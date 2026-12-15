(function () {
  'use strict';
  const VIZ = window.VIZ;
  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const v = (ad) => `var(--kl32c-${ad})`;
  const n1 = (x) => Math.round(x * 10) / 10;
  const tr = (x) => String(x).replace('.', ',').replace('-', '−');
  const sinir01 = (x) => Math.max(0, Math.min(1, x));
  const ara = (a, b, u) => a + (b - a) * u;

  /* ---------- çizim parçaları ---------- */
  const yol = (d, dolgu, cizgi, w = 1.6, ek = '') => `<path d="${d}" style="fill:${dolgu || 'none'};stroke:${cizgi || 'none'};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round;${ek}"/>`;
  const dik = (x, y, w, h, r, dolgu, cizgi, sw = 1.4, ek = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${r}" style="fill:${dolgu};stroke:${cizgi || 'none'};stroke-width:${sw};${ek}"/>`;
  const elp = (x, y, rx, ry, dolgu, cizgi, sw = 1.4, ek = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" style="fill:${dolgu};stroke:${cizgi || 'none'};stroke-width:${sw};${ek}"/>`;
  const grp = (d, ic, ek = '') => `<g transform="${d}"${ek}>${ic}</g>`;
  /* iki kenarlı damar: çeper + lümen + parlama; bos = kan yok */
  const damar = (d, w, tur, bos) => yol(d, 'none', v(tur + '-k'), w + 2, bos ? 'opacity:.6' : '') + yol(d, 'none', bos ? v('sol') : v(tur), w) + (w > 4 && !bos ? yol(d, 'none', 'rgba(255,255,255,.28)', w * 0.28) : '');
  const rozet = (S, x, y, s, o) => `<g class="kl32c-rz">${S.rozet(x, y, s, o)}</g>`;
  const pol = (r, a) => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)];
  const yay = (r, a1, a2) => { const p = pol(r, a1), q = pol(r, a2); return `M${n1(p[0])} ${n1(p[1])}A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 1 : 0} ${n1(q[0])} ${n1(q[1])}`; };
  const yayN = (r, a1, a2, n = 10) => Array.from({ length: n + 1 }, (_, i) => pol(r, ara(a1, a2, i / n)));
  const kilavuz = (S, a, b) => S.cizgi([a, b], { renk: 'muted', w: 1.1 });
  const tarama = (id) => `<pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" style="fill:${v('isk')};opacity:.62"/><path d="M0 0V7" style="stroke:var(--crit);stroke-width:2;opacity:.75"/></pattern>`;
  const kan = (S, pts, t, o = {}) => S.akis(pts, t, Object.assign({ renk: 'paper', r: 2, n: 8, hiz: 0.16 }, o));

  /* Göz küresi kesiti: merkez (0,0), yarıçap ≈ 83; kornea solda, optik sinir sağda.
     o: bas (0–1 dış bası), retAk / korAk (akım var mı), isk (iç retina), iskD (dış retina), ic (vitreusa eklenecek çizim) */
  function goz(S, t, o) {
    const b = o.bas || 0;
    let s = '';
    s += yol('M76 0C100 2 126 8 156 15', 'none', v('dur-k'), 38, 'stroke-linecap:butt') + yol('M76 0C100 2 126 8 156 15', 'none', v('dur'), 35, 'stroke-linecap:butt')
      + yol('M76 0C100 2 126 8 156 15', 'none', v('bos'), 29, 'stroke-linecap:butt') + yol('M70 0C100 2 126 8 156 15', 'none', v('sin-k'), 25, 'stroke-linecap:butt') + yol('M70 0C100 2 126 8 156 15', 'none', v('sin'), 22.5, 'stroke-linecap:butt');
    for (let k = -2; k <= 2; k++) s += yol(`M74 ${k * 4}C100 ${2 + k * 4} 126 ${8 + k * 4} 155 ${15 + k * 4}`, 'none', v('sin-k'), 0.7, 'opacity:.5');
    s += `<circle r="74" style="fill:${v('vit')}"/>`;
    /* ön kamara, kornea, iris, lens */
    s += yol('M-64 -51C-106 -35 -106 35 -64 51C-58 24 -58 -24 -64 -51Z', v('kno'), v('kno-k'), 1) + yol('M-64 -51C-106 -35 -106 35 -64 51', 'none', v('kno-k'), 6.5) + yol('M-64 -51C-106 -35 -106 35 -64 51', 'none', v('kno'), 4);
    s += yol('M-64 -50C-70 -40 -74 -28 -75 -15C-70 -20 -62 -34 -58 -46Z', v('iri'), v('iri-k'), 1.2) + yol('M-64 50C-70 40 -74 28 -75 15C-70 20 -62 34 -58 46Z', v('iri'), v('iri-k'), 1.2);
    s += yol('M-60 -27C-76 -16 -76 16 -60 27C-42 16 -42 -16 -60 -27Z', v('len'), v('kno-k'), 1.6) + yol('M-60 -20C-69 -10 -69 10 -60 20M-57 -16C-50 -8 -50 8 -57 16', 'none', v('kno-k'), 0.8, 'opacity:.6');
    s += yol('M-58 -46L-60 -28M-53 -50L-56 -26M-58 46L-60 28M-53 50L-56 26', 'none', v('kno-k'), 0.9);
    /* duvar: sklera, koroid, retina */
    s += yol(yay(81, -141, 141), 'none', v('skl-k'), 8.5, 'stroke-linecap:butt') + yol(yay(81, -141, 141), 'none', v('skl'), 6, 'stroke-linecap:butt');
    s += yol(yay(74.5, -138, -10), 'none', v('kor-k'), 6.4, 'stroke-linecap:butt') + yol(yay(74.5, 10, 138), 'none', v('kor-k'), 6.4, 'stroke-linecap:butt');
    const kR = o.korAk === false ? v('sol') : v('kor');
    s += yol(yay(74.5, -138, -10), 'none', kR, 4.6, 'stroke-linecap:butt') + yol(yay(74.5, 10, 138), 'none', kR, 4.6, 'stroke-linecap:butt');
    s += yol(yay(68.4, -126, -9), 'none', v('ret'), 6, 'stroke-linecap:butt') + yol(yay(68.4, 9, 126), 'none', v('ret'), 6, 'stroke-linecap:butt');
    if (o.iskD) s += [[-126, -9], [9, 126]].map((a) => yol(yay(70, a[0], a[1]), 'none', v('isk'), 3, `stroke-linecap:butt;opacity:${n1(o.iskD)}`)).join('');
    if (o.isk) s += [[-126, -9], [9, 126]].map((a) => yol(yay(66.8, a[0], a[1]), 'none', v('isk'), 3.4, `stroke-linecap:butt;opacity:${n1(o.isk)}`)).join('');
    s += yol('M72 -11C62 -10 60 -4 64 0C60 4 62 10 72 11Z', v('sin'), v('sin-k'), 1);
    if (o.ic) s += o.ic;
    /* santral retinal arter ve ven */
    const inc = 1 - 0.55 * b, u = `M156 20C126 13 100 7 66 3`, uv = `M156 10C126 3 100 -3 66 -3`, bos = o.retAk === false;
    s += damar(uv, 3 * inc, 'ven', b > 0.5) + damar(u, 3 * inc, 'art', bos && b > 0.5);
    s += damar(`M66 3L63 -6${yay(62.5, -6, -116).replace(/^M[^A]+/, '')}`, 2.6 * inc, 'art', bos) + damar(`M66 3L63 6${yay(62.5, 6, 116).replace(/^M[^A]+/, '')}`, 2.6 * inc, 'art', bos);
    s += damar(yay(58, -8, -104), 2 * inc, 'ven', bos) + damar(yay(58, 8, 104), 2 * inc, 'ven', bos);
    if (!bos) { const g = [[156, 20], [126, 14], [100, 8], [66, 3]]; s += kan(S, g.concat(yayN(62.5, -6, -116)), t, { r: 1.7, hiz: 0.2 }) + kan(S, g.concat(yayN(62.5, 6, 116)), t, { r: 1.7, hiz: 0.2 }); }
    if (o.korAk !== false) s += kan(S, yayN(74.5, -14, -134), t, { r: 1.8, hiz: 0.2 }) + kan(S, yayN(74.5, 14, 134), t, { r: 1.8, hiz: 0.2 });
    return s;
  }

  /* ---------- 1) sıklık ---------- */
  VIZ.kl32c_siklik = (el) => {
    const D = [
      { g: 'h', ad: 'Toda la cirugía', x1: 0.08, x2: 0.17, et: '0,08–0,17', m: `<b>Todas las operaciones.</b> En dos grandes estudios, la NOI se presenta aproximadamente una vez por cada 60.000–125.000 anestesias; es decir, 0,08–0,17 por 10.000. ${K8(1141)}` },
      { g: 'o', ad: 'Rubin', x: 1.02, et: '1,02', m: `<b>Rubin, fusión vertebral.</b> NOI de 1,02 por 10.000 en más de 2,5 millones de altas; ha disminuido con el tiempo. ${K8(1147)}` },
      { g: 'o', ad: 'Chang–Miller', x: 2.8, et: '2,8', m: `<b>Chang y Miller, columna.</b> 4 NOI en 14.102 procedimientos (0,028%). ${K8(1141)}` },
      { g: 'o', ad: 'Shen', bos: true, x: 3.09, et: '3,09', m: `<b>Shen, columna.</b> PVP de 3,09 por 10.000 en la Muestra Nacional de Pacientes Hospitalizados de EE. UU. ${K8(1141)}` },
      { g: 'o', ad: 'Patil', x: 9.4, et: '9,4', bos: true, m: `<b>Patil, columna.</b> 0,094%. No es solo NOI, sino la tasa de pérdida visual general; por eso el punto está hueco. ${K8(1141)}` },
      { g: 'o', ad: 'Stevens', x: 11.6, et: '11,6', m: `<b>Stevens, columna.</b> 4 NOI en 3450 procedimientos (0,1%). ${K8(1141)}` },
      { g: 'k', ad: 'Rubin', x: 1.43, et: '1,43', m: `<b>Rubin, cardiaca.</b> 794 NOI en más de 5 millones de altas; media de 1,43 por 10.000 al año. ${K8(1148)}` },
      { g: 'k', ad: 'Nuttall', x: 6, et: '6', m: `<b>Nuttall, cardiaca.</b> 17 NOI en unas 28.000 operaciones (0,06%). ${K8(1148)}` },
      { g: 'k', ad: 'Shen', bos: true, x: 8.64, et: '8,64', m: `<b>Shen, cardiaca.</b> PVP de 8,64 por 10.000. ${K8(1141)}` },
      { g: 'k', ad: 'Kalyani', x: 11.3, et: '11,3', m: `<b>Kalyani, cardiaca.</b> 11 NOI en 9701 operaciones a lo largo de 9 años (0,11%). ${K8(1148)}` },
      { g: 'k', ad: 'Shapira', x: 133, et: '133', m: `<b>Shapira, cardiaca.</b> 8 NOIA (aproximadamente 1,3%) en una serie de solo 602 pacientes. ${K8('1141, 1147–1148')}` },
      { g: 'r', ad: 'OAR (cardiaca)', x: 7.8, et: '7,8', m: `<b>Oclusión de la arteria retiniana, cirugía cardiaca.</b> 4564 casos en más de 5,8 millones de procedimientos: 7,8 por 10.000. ${K8(1143)}` }
    ];
    const RN = { h: 'muted', o: 'basic', k: 'crit', r: 'warn' };
    let sec = -1;
    const don = SEKIL.sahne(el, { vb: [640, 430], vbDar: [360, 430], baslik: 'Casos de pérdida visual por cada diez mil operaciones, eje logarítmico',
      secenek: { id: 'g', ad: 'Cirugía', liste: [{ d: 'hep', ad: 'Todas' }, { d: 'o', ad: 'Columna' }, { d: 'k', ad: 'Cardiaca' }] },
      ciz: (S, t, p) => {
        const L = D.map((d, i) => ({ ...d, i })).filter((d) => p.g === 'hep' || d.g === 'h' || d.g === p.g || (p.g === 'k' && d.g === 'r'));
        const x0 = S.dar ? 106 : 150, x1 = S.dar ? 344 : 616, yA = 370, top = 34;
        const X = (z) => x0 + (Math.log10(z) - Math.log10(0.05)) / (Math.log10(200) - Math.log10(0.05)) * (x1 - x0);
        const h = Math.min(46, (yA - top) / L.length);
        let s = '';
        (S.dar ? [0.1, 1, 10, 100] : [0.1, 0.3, 1, 3, 10, 30, 100, 200]).forEach((z) => { s += `<line x1="${n1(X(z))}" x2="${n1(X(z))}" y1="${top - 8}" y2="${yA}" class="sk-izgara"/>` + S.t(X(z), yA + 20, tr(z), { a: 'middle', c: 'm' }); });
        s += `<path d="M${x0} ${yA}H${x1}" class="sk-eksen"/>` + S.t((x0 + x1) / 2, yA + 44, 'Casos por 10.000 procedimientos (logarítmico)', { a: 'middle' });
        let onc = '';
        L.forEach((d, k) => {
          const y = top + h * (k + 0.5), c = RN[d.g], on = d.i === sec;
          if (onc && onc !== d.g) s += S.cizgi([[4, y - h / 2], [x1, y - h / 2]], { renk: 'line', w: 1.4 });
          onc = d.g;
          let r = `<rect x="2" y="${n1(y - h / 2 + 1)}" width="${x1 + 14}" height="${n1(h - 2)}" rx="6" style="fill:${on ? 'var(--accent-soft)' : 'transparent'}"/>`;
          r += dik(6, y - 8, 4, 16, 2, SEKIL.renk(c)) + S.t(16, y + 5, d.ad, { c: on ? 'b' : '' });
          if (d.x1) r += dik(X(d.x1), y - 6, X(d.x2) - X(d.x1), 12, 6, SEKIL.renk('muted')) + S.t(X(d.x2) + 8, y + 5, d.et, { c: 'b' });
          else {
            r += S.cizgi([[x0, y], [X(d.x) - 9, y]], { renk: c, w: 1.4, soluk: true });
            r += d.g === 'r' ? dik(X(d.x) - 7, y - 7, 14, 14, 2, SEKIL.renk(c), 'var(--paper)', 2) : `<circle cx="${n1(X(d.x))}" cy="${n1(y)}" r="${on ? 9 : 7}" style="fill:${d.bos ? 'var(--paper)' : SEKIL.renk(c)};stroke:${d.bos ? SEKIL.renk(c) : 'var(--paper)'};stroke-width:${d.bos ? 3 : 2}"/>`;
            r += d.x > 60 ? S.t(X(d.x) - 14, y + 5, d.et, { c: 'b', a: 'end' }) : S.t(X(d.x) + 13, y + 5, d.et, { c: 'b' });
          }
          s += `<g class="kl32c-sec" data-n="${d.i}">${r}</g>`;
        });
        return s;
      },
      metin: () => (sec >= 0 ? D[sec].m : `Toque una fila. El círculo vacío indica pérdida visual general, el círculo lleno la NOI y el cuadrado la OAR. La pequeña serie unicéntrica de Shapira da la tasa más alta; los datos de altas de millones de pacientes oscilan entre 1 y 9 por 10.000, aproximadamente. ${K8('1141, 1147–1148')}`)
    });
    el.addEventListener('click', (e) => {
      const g = e.target.closest('[data-n]');
      if (g) { sec = +g.dataset.n === sec ? -1 : +g.dataset.n; el.querySelector('[data-s][aria-pressed="true"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); }
      else if (e.isTrusted && e.target.closest('[data-s]') && sec >= 0) { sec = -1; el.querySelector('[data-s][aria-pressed="true"]').dispatchEvent(new MouseEvent('click', { bubbles: true })); }
    });
    return don;
  };

  /* ---------- 2) optik sinirin kanlanması ---------- */
  VIZ.kl32c_sinir = (el) => SEKIL.sahne(el, { vb: [640, 400], vbDar: [360, 372], hareket: true, baslik: 'Sección longitudinal de la cabeza del nervio óptico y sus vasos',
    secenek: { id: 'd', ad: 'Vaso', liste: [{ d: 'acik', ad: 'Permeable' }, { d: 'sra', ad: 'ACR ocluida' }, { d: 'sil', ad: 'Ciliar post. corta ↓' }, { d: 'pia', ad: 'Ramas piales ↓' }] },
    ciz: (S, t, p) => {
      const k = S.dar ? 0.72 : 1, ox = S.dar ? -100.8 : 0, oy = S.dar ? 52 : 30, M = (x, y) => [x * k + ox, y * k + oy];
      const CX = 760, W = (r, y) => CX - Math.sqrt(r * r - (y - 170) * (y - 170));
      const ark = (r, y1, y2) => `M${n1(W(r, y1))} ${y1}A${r} ${r} 0 0 ${y2 > y1 ? 0 : 1} ${n1(W(r, y2))} ${y2}`;
      const arkN = (r, y1, y2) => Array.from({ length: 9 }, (_, i) => { const y = ara(y1, y2, i / 8); return [W(r, y), y]; });
      const sra = p.d === 'sra', sil = p.d === 'sil', pia = p.d === 'pia';
      let g = `<rect x="430" y="10" width="210" height="320" style="fill:${v('vit')}"/>`;
      g += `<path d="M430 10H${n1(W(300, 10))}A300 300 0 0 0 ${n1(W(300, 330))} 330H430Z" style="fill:var(--paper)"/>`;
      /* göz duvarı */
      [[289, 23, 'skl-k'], [289, 20, 'skl'], [272, 13, 'kor-k'], [272, 11, 'kor'], [255, 22, 'ret']].forEach((a) => { g += yol(ark(a[0], 10, 330), 'none', v(a[2]), a[1], 'stroke-linecap:butt'); });
      g += yol(ark(262, 10, 330), 'none', v('ret-k'), 1, 'stroke-dasharray:2 3') + yol(ark(253, 10, 330), 'none', v('ret-k'), 1.2, 'stroke-dasharray:1 3');
      g += yol(ark(247, 10, 330), 'none', v('sin'), 6, 'stroke-linecap:butt') + yol(ark(244, 10, 330), 'none', v('sin-k'), 1, 'stroke-linecap:butt');
      /* kılıflar: dura, subaraknoid boşluk */
      [1, -1].forEach((q) => { const Y = (y) => 170 + q * (y - 170); const d1 = `M14 ${Y(102)}L436 ${Y(102)}C456 ${Y(102)} 464 ${Y(92)} 474 ${Y(76)}`;
        g += yol(`M14 ${Y(114)}L440 ${Y(114)}C450 ${Y(114)} 456 ${Y(118)} 460 ${Y(126)}`, 'none', v('bos'), 16, 'stroke-linecap:butt');
        for (let i = 0; i < 20; i++) g += yol(`M${22 + i * 21} ${Y(108)}L${28 + i * 21} ${Y(121)}`, 'none', v('kno-k'), 0.8, 'opacity:.6');
        g += yol(d1, 'none', v('dur-k'), 13, 'stroke-linecap:butt') + yol(d1, 'none', v('dur'), 10.5, 'stroke-linecap:butt') + yol(`M14 ${Y(98)}L436 ${Y(98)}`, 'none', v('dur-k'), 0.8, 'opacity:.6'); });
      /* sinir gövdesi ve disk */
      const sis = sil ? 24 : 0;
      const govde = `M14 122L436 122C452 122 458 136 470 137L494 137C508 137 513 128 514 112L522 112C${522 + sis} 138 ${504 + sis} 154 ${500 + sis * 1.1} 170C${504 + sis} 186 ${522 + sis} 202 522 228L514 228C513 212 508 203 494 203L470 203C458 204 452 218 436 218L14 218Z`;
      g += yol(govde, v('sin'), v('sin-k'), 1.6);
      for (let i = 0; i < 12; i++) {
        const y0 = 127 + i * 7.8, ym = 170 + (y0 - 170) * 0.7, u = i < 6, e = u ? 96 : 244, e2 = u ? 14 : 326;
        g += yol(`M14 ${n1(y0)}L438 ${n1(y0)}C454 ${n1(y0)} 459 ${n1(ym)} 472 ${n1(ym)}L490 ${n1(ym)}C${504 + sis * 0.8} ${n1(ym)} ${512 + sis * 0.4} ${u ? 130 : 210} ${n1(W(248 - (i % 3) * 1.5, e))} ${e}A247 247 0 0 ${u ? 1 : 0} ${n1(W(247, e2))} ${e2}`, 'none', v('sin-k'), sil && i > 1 && i < 10 ? 1.6 : 0.9, 'opacity:.65');
      }
      /* septalar */
      for (let i = 0; i < 9; i++) g += yol(`M${46 + i * 46} 122L${50 + i * 46} 150M${46 + i * 46} 218L${50 + i * 46} 190`, 'none', v('dur-k'), 1.8, 'opacity:.7');
      /* iskemik alan */
      g += `<defs>${tarama('kl32c-sin-tar')}</defs>`;
      if (pia) g += yol('M150 123L436 123C450 123 456 134 464 137L464 203C456 206 450 217 436 217L150 217C164 190 164 150 150 123Z', 'url(#kl32c-sin-tar)', 'var(--crit)', 2);
      if (sil) g += yol(`M482 138L494 138C508 137 513 128 516 118C${524 + sis} 140 ${504 + sis} 154 ${500 + sis * 1.1} 170C${504 + sis} 186 ${524 + sis} 200 516 222C513 212 508 203 494 202L482 202Z`, 'url(#kl32c-sin-tar)', 'var(--crit)', 2);
      if (sra) g += yol(ark(250, 10, 108), 'none', 'url(#kl32c-sin-tar)', 13, 'stroke-linecap:butt') + yol(ark(250, 232, 330), 'none', 'url(#kl32c-sin-tar)', 13, 'stroke-linecap:butt') + yol(ark(256.5, 10, 108), 'none', 'var(--crit)', 1.6) + yol(ark(256.5, 232, 330), 'none', 'var(--crit)', 1.6);
      /* lamina kribroza */
      for (let i = 0; i < 7; i++) { const y = 140 + i * 10, x = 466 + Math.pow((y - 170) / 32, 2) * 5; g += dik(x, y - 2.8, 13, 5.6, 2.5, v('lam'), v('dur-k'), 0.8); }
      /* pial ağ ve merkezcil dallar */
      [1, -1].forEach((q) => { const Y = (y) => n1(170 + q * (y - 170)); let d = `M20 ${Y(120)}`; for (let i = 0; i < 21; i++) d += `q10 ${(i % 2 ? 4 : -4) * q} 20 0`;
        g += damar(d, 2.2, 'art', pia);
        for (let i = 0; i < 9; i++) { const x = 48 + i * 46; g += damar(`M${x} ${Y(121)}C${x + 3} ${Y(130)} ${x} ${Y(136)} ${x + 5} ${Y(146)}M${x + 2} ${Y(134)}L${x - 6} ${Y(143)}`, 1.5, 'art', pia); if (!pia) g += kan(S, [[x, 170 + q * (-49)], [x + 2, 170 + q * (-36)], [x + 5, 170 + q * (-24)]], t + i * 0.3, { n: 1, r: 1.5, hiz: 0.6 }); } });
      /* santral retinal ven ve arter */
      g += damar(`M112 322C160 316 188 290 208 258C226 222 246 164 300 164L498 164C512 160 512 140 520 112${ark(240, 112, 10).replace(/^M[^A]+/, '')}`, 5, 'ven') + damar(`M498 164C514 176 514 200 520 228${ark(240, 228, 330).replace(/^M[^A]+/, '')}`, 3.6, 'ven');
      const artD = 'M146 330C190 324 212 292 228 262C244 226 262 178 312 176L498 176', artP = [[146, 330], [190, 312], [228, 262], [250, 216], [276, 186], [312, 176], [498, 176]];
      g += damar(artD, 5, 'art') + damar(`M498 176C510 168 510 144 516 112${ark(244, 112, 10).replace(/^M[^A]+/, '')}`, 3.4, 'art', sra) + damar(`M498 176C510 182 510 200 516 228${ark(244, 228, 330).replace(/^M[^A]+/, '')}`, 3.4, 'art', sra);
      /* merkezkaç dallar: her gözde yok (kesik) */
      for (let i = 0; i < 4; i++) g += yol(`M${330 + i * 30} 176C${336 + i * 30} 188 ${334 + i * 30} 194 ${342 + i * 30} 202M${336 + i * 30} 174C${342 + i * 30} 158 ${340 + i * 30} 152 ${346 + i * 30} 142`, 'none', v('art-k'), 1.8, 'stroke-dasharray:3 3;stroke-linecap:butt');
      if (sra) { g += yol('M434 176L460 176', 'none', 'var(--crit)', 8) + yol('M440 170L454 182M454 170L440 182', 'none', 'var(--paper)', 2); g += kan(S, artP.slice(0, 5), t, { n: 3, r: 2.2, hiz: 0.05 }); }
      else g += kan(S, artP.concat([[508, 150], [516, 112]], arkN(244, 100, 14)), t, { r: 2.2, n: 12, hiz: 0.12 }) + kan(S, [[498, 176], [508, 198], [516, 228]].concat(arkN(244, 240, 326)), t, { r: 2, n: 5, hiz: 0.25 });
      /* kısa arka siliyer arterler + Zinn–Haller kesiti */
      [1, -1].forEach((q) => { const Y = (y) => n1(170 + q * (y - 170)); const w = sil ? 2 : 4.6;
        const a = `M300 ${Y(46)}C360 ${Y(38)} 418 ${Y(56)} 450 ${Y(84)}C466 ${Y(100)} 476 ${Y(112)} 484 ${Y(126)}C488 ${Y(134)} 490 ${Y(140)} 492 ${Y(150)}`, c = `M462 ${Y(96)}C474 ${Y(92)} 486 ${Y(96)} ${n1(W(272, 84))} ${Y(84)}`;
        g += damar(a, w, 'art', sil) + damar(c, w * 0.7, 'art', sil) + elp(474, 170 - q * 44, 6, 6, 'var(--paper)', v('art-k'), 2, 'stroke-dasharray:3 2.4');
        if (!sil) { const R = (y) => 170 + q * (y - 170); g += kan(S, [[300, R(46)], [360, R(42)], [418, R(62)], [450, R(84)], [476, R(112)], [492, R(150)]], t, { r: 2, n: 7, hiz: 0.18 }) + kan(S, arkN(272, R(84), R(16)), t, { r: 2, n: 4, hiz: 0.25 }); } });
      let s = `<defs><clipPath id="kl32c-sin-klip"><rect x="${S.dar ? 144 : 14}" y="10" width="${S.dar ? 494 : 626}" height="322" rx="10"/></clipPath></defs>` + grp(`translate(${ox} ${oy}) scale(${k})`, `<g clip-path="url(#kl32c-sin-klip)">${g}</g>`);
      /* etiketler */
      const E = S.dar
        ? [['Duramadre', 4, 24, [190, 100], 'a'], ['Arteria ciliar posterior corta', 78, 24, [360, 44], 'a'], ['Esclera', 354, 24, [W(289, 22), 22], 'e'], ['Coroides', 354, 44, [W(272, 40), 40], 'e'], ['Retina', 354, 82, [W(255, 54), 54], 'e'], ['Disco', 354, 180, [506, 172], 'e'], ['VCR', 4, 270, [160, 307], 'a'], ['ACR', 40, 312, [196, 304], 'a'], ['Red pial', 96, 312, [330, 220], 'a'], ['Lámina cribosa', 354, 312, [473, 200], 'e'], ['Círculo de Zinn–Haller (interrumpido)', 354, 336, [474, 214], 'e']]
        : [['Duramadre', 24, 18, [44, 100], 'a'], ['Espacio subaracnoideo', 84, 18, [150, 114], 'a'], ['Arteria ciliar posterior corta', 262, 18, [340, 44], 'a'], ['Esclera', 634, 84, [W(289, 70), 70], 'e'], ['Coroides', 634, 108, [W(272, 88), 88], 'e'], ['Retina', 634, 132, [W(255, 108), 108], 'e'], ['Prelaminar', 634, 196, [494, 158], 'e'], ['Fibras superficiales', 634, 290, [W(247, 262), 262], 'e'], ['VCR', 70, 386, [124, 320], 'a'], ['ACR', 126, 386, [168, 326], 'a'], ['Red pial', 250, 386, [330, 220], 'a'], ['Lámina cribosa', 340, 386, [472, 202], 'a'], ['Círculo de Zinn–Haller', 634, 386, [476, 216], 'e']];
      E.forEach((e) => { if (e[5]) return; const q = M(e[3][0], e[3][1]), ust = e[2] < q[1] - 12, alt = e[2] > q[1] + 24, gen = e[0].length * 7, bx = e[4] === 'e' ? e[1] - (ust || alt ? gen / 2 : gen + 3) : e[1] + gen / 2; s += kilavuz(S, [bx, ust && e[4] !== 'e' ? e[2] + 5 : alt ? e[2] - 13 : e[2] - 5], q) + S.daire(q[0], q[1], 2.4, { dolgu: 'ink', renk: 'paper', w: 1 }); });
      E.forEach((e) => { s += S.t(e[1], e[2], e[0], { a: e[4] === 'e' ? 'end' : undefined, renk: e[0] === 'ACR' ? 'crit' : e[0] === 'VCR' ? 'basic' : undefined, c: /SR/.test(e[0]) ? 'b' : '' }); });
      if (!S.dar) { s += S.ok([[84, 153], [84, 247]], { cift: true, w: 1.6 }) + S.t(92, 205, '≈3 mm', { c: 'b' }) + S.t(20, 296, '← cerebro', { c: 'm' }) + S.t(112, 229, 'Retrolaminar'); }
      else s += S.t(6, 362, '← hacia el cerebro', { c: 'm' }) + S.t(6, 178, '≈3 mm', { c: 'b' });
      if (sil) s += rozet(S, ...(S.dar ? [280, 358] : [380, 291]), 'NOIA: disco edematoso', { dolgu: 'crit-soft', renk: 'crit' });
      if (pia) s += rozet(S, ...(S.dar ? [270, 358] : [380, 291]), 'NOIP: disco normal', { dolgu: 'crit-soft', renk: 'crit' });
      if (sra) s += rozet(S, ...(S.dar ? [270, 358] : [380, 291]), 'OACR: retina interna', { dolgu: 'crit-soft', renk: 'crit' });
      return s;
    },
    metin: (p) => ({
      acik: `<b>Permeable.</b> El disco prelaminar recibe sangre sobre todo de las arterias ciliares posteriores cortas y la porción posterior del nervio óptico, del sistema pial (centrípeto). Las ramas centrífugas de trazo discontinuo no existen en todos los ojos. Las diferencias circulatorias pueden aumentar la predisposición a la NOIP. ${K8(1145)}`,
      sra: `<b>ACR ocluida.</b> La retina interna está isquémica; desde la coroides puede seguir llegando algo de O₂ a las capas externas. ${K8(1142)}`,
      sil: `<b>Flujo reducido en la arteria ciliar posterior corta.</b> La isquemia del disco prelaminar puede causar NOIA. El disco está edematoso. ${K8('1145–1146')}`,
      pia: `<b>Flujo pial reducido.</b> La isquemia de la porción posterior del nervio óptico puede causar NOIP. Al principio el disco es normal. ${K8('1145–1146')}`
    }[p.d]) });

  /* ---------- 3) retina iskemisi ---------- */
  VIZ.kl32c_iskemi = (el) => SEKIL.sahne(el, { vb: [640, 420], vbDar: [360, 600], hareket: true, baslik: 'Flujo retiniano con ligadura arterial y con presión sobre el ojo',
    secenek: { id: 'y', ad: 'Método', liste: [{ d: 'bag', ad: 'Arteria ligada' }, { d: 'bas', ad: 'Compresión' }] },
    param: [{ id: 'dk', ad: 'Duración', min: 0, max: 240, adim: 5, deger: 60, birim: 'min' }],
    ciz: (S, t, p) => {
      const bas = p.y === 'bas', ic = bas ? sinir01((p.dk - 10) / 50) : sinir01((p.dk - 90) / 150), dis = bas ? sinir01((p.dk - 60) / 120) : 0;
      const ex = S.dar ? 160 : 128, ey = S.dar ? 112 : 132, ek = S.dar ? 1.05 : 1.1;
      let s = '';
      s += grp(`translate(${ex} ${ey}) scale(${n1(ek * 100 * (bas ? 0.93 : 1)) / 100} ${ek * (bas ? 1.03 : 1)})`, goz(S, t, { bas: bas ? 1 : 0, retAk: false, korAk: !bas, isk: ic, iskD: dis }));
      if (bas) { const fx = ex - 118 * ek * 0.93;
        s += yol(`M${n1(fx - 20)} ${ey - 78}L${n1(fx + 8)} ${ey - 78}C${n1(fx + 24)} ${ey - 50} ${n1(fx + 27)} ${ey - 26} ${n1(fx + 27)} ${ey}C${n1(fx + 27)} ${ey + 26} ${n1(fx + 24)} ${ey + 50} ${n1(fx + 8)} ${ey + 78}L${n1(fx - 20)} ${ey + 78}Z`, v('kop'), v('kop-k'), 2);
        for (let i = 0; i < 16; i++) s += elp(fx - 12 + (i * 7) % 24, ey - 66 + i * 8.8, 2.2, 1.7, v('kop-k'), '', 0, 'opacity:.45');
        s += S.ok([[fx - 14, ey], [fx + 20, ey]], { renk: 'crit', w: 4 }) + S.t(S.dar ? 4 : 6, ey + 104, 'Borde de espuma', {}) + rozet(S, ex + (S.dar ? 112 : 84), ey - 92, 'PIO ↑', { dolgu: 'crit-soft', renk: 'crit', w: 62 });
      } else { const lx = ex + 118 * ek, ly = ey + 13 * ek;
        s += grp(`translate(${n1(lx)} ${n1(ly + 2)}) rotate(13)`, yol('M0 -9L0 9M3.5 -9L3.5 9', 'none', 'var(--crit)', 2.6) + yol('M2 9C-16 2 -18 20 2 11C20 20 20 2 2 9', 'none', 'var(--crit)', 2.2)) + S.t(lx + 4, ly + 44, 'ACR ligada', { a: 'middle', c: 'b', renk: 'crit' }); }
      /* retina katmanları */
      const kx = S.dar ? 10 : 338, ky = S.dar ? 238 : 26, kw = S.dar ? 196 : 152, kh = 190, Y = (y) => ky + y;
      let r = dik(kx, ky, kw, kh, 0, v('ret')) + dik(kx, ky, kw, 16, 0, v('vit')) + dik(kx, Y(16), kw, 10, 0, v('sin'));
      for (let i = 0; i < 4; i++) r += yol(`M${kx} ${Y(17.5 + i * 2.4)}H${kx + kw}`, 'none', v('sin-k'), 0.7, 'opacity:.7');
      for (let i = 0; i < kw / 5; i++) r += yol(`M${n1(kx + i * 5 + (i % 3))} ${Y(50)}L${n1(kx + i * 5 + (i % 2) * 3)} ${Y(70)}M${n1(kx + i * 5)} ${Y(94)}L${n1(kx + i * 5 + (i % 3))} ${Y(104)}`, 'none', v('ret-k'), 0.8, 'opacity:.45');
      const huc = (x, y, rr, d) => elp(x, y, rr, rr, v('hc'), v('hc-k'), 1, `opacity:${n1(1 - d * 0.75)}`) + (d > 0.05 ? elp(x, y, rr, rr, v('isk'), 'var(--crit)', 1, `opacity:${n1(d * 0.75)}`) : '') + (rr > 6 && d < 0.9 ? elp(x, y, rr * 0.4, rr * 0.4, v('hc-k'), '') : '');
      const d1 = sinir01(ic * 1.6), d2 = sinir01(ic * 1.6 - 0.4);
      for (let x = kx + 14; x < kx + kw - 6; x += 24) r += yol(`M${x} ${Y(30)}L${x + 3} ${Y(24)}M${x} ${Y(44)}L${x - 5} ${Y(54)}M${x} ${Y(44)}L${x + 6} ${Y(55)}`, 'none', v('hc-k'), 1.2) + huc(x, Y(38), 8, d1);
      for (let q = 0; q < 2; q++) for (let x = kx + 7 + q * 5; x < kx + kw - 4; x += 11) r += huc(x, Y(77 + q * 10), 4.2, d2);
      for (let q = 0; q < 3; q++) for (let x = kx + 5 + (q % 2) * 4; x < kx + kw - 3; x += 8) r += huc(x, Y(109 + q * 7), 3.1, dis);
      for (let x = kx + 5; x < kx + kw - 3; x += 7) r += dik(x - 2, Y(127), 4, 21, 2, dis > 0.5 ? v('isk') : v('sol'), v('hc-k'), 0.8);
      for (let x = kx; x < kx + kw - 4; x += 14) r += dik(x + 0.6, Y(150), 12.8, 9, 2, v('iri'), v('iri-k'), 0.8);
      r += dik(kx, Y(160), kw, 30, 0, bas ? v('sol') : v('kor'));
      const kc = [[kx, Y(176)], [kx + kw * 0.3, Y(171)], [kx + kw * 0.65, Y(180)], [kx + kw, Y(174)]];
      r += damar(`M${kx} ${Y(176)}C${kx + kw * 0.3} ${Y(166)} ${kx + kw * 0.65} ${Y(186)} ${kx + kw} ${Y(174)}`, bas ? 4 : 13, 'art', bas) + (bas ? '' : kan(S, kc, t, { r: 3.4, n: 6, hiz: 0.22 }));
      [0.22, 0.62].forEach((u, i) => { r += elp(kx + kw * u + 13, Y(58), bas ? 5 : 6, bas ? 1.6 : 5, v('sol'), v('art-k'), 1.6) + elp(kx + kw * (u + 0.14), Y(97), 4, bas ? 1.2 : 3.4, v('sol'), v('art-k'), 1.4); });
      s += `<defs><clipPath id="kl32c-isk-k"><rect x="${kx}" y="${ky}" width="${kw}" height="${kh}" rx="8"/></clipPath></defs><g clip-path="url(#kl32c-isk-k)">${r}</g>` + dik(kx, ky, kw, kh, 8, 'none', v('ret-k'), 1.6);
      if (!bas) [0.2, 0.5, 0.8].forEach((u) => { s += S.ok([[kx + kw * u, Y(158)], [kx + kw * u, Y(124)]], { renk: 'ok', w: 2.6 }); });
      const lx = kx + kw + 10;
      s += S.t(lx, Y(14), 'Vítreo', { c: 'm' }) + S.t(lx, Y(40), 'Célula ganglionar', { c: 'b' }) + S.t(lx, Y(58), bas ? 'a 30–50 mmHg' : 'se afecta primero', { renk: 'crit', c: 'b' }) + (bas ? S.t(lx, Y(75), 'se altera', { renk: 'crit', c: 'b' }) : '') + S.t(lx, Y(98), 'Capa nuclear interna', {}) + S.t(lx, Y(130), 'Fotorreceptor', {}) + S.t(lx, Y(156), bas ? '' : 'O₂ ↑ desde la coroides', { renk: 'ok', c: 'b' }) + S.t(lx, Y(180), bas ? 'Flujo coroideo ↓' : 'Coroides: con flujo', { renk: bas ? 'crit' : undefined });
      /* zaman ekseni */
      const R = bas ? [['Rata (BN)', [20, 40]], ['Ratón', [30, 45, 60]], ['Rata (S-D)', [45, 60]], ['Mono + PA ↓', [60]]] : [['Rata (S-D)', [45, 60]], ['Mono', [97]]];
      const tx = S.dar ? 112 : 150, tw = (S.dar ? 344 : 616) - tx, ty = S.dar ? 462 : 284, rh = 23, X = (d) => tx + d / 240 * tw, yb = ty + 4 * rh;
      [0, 60, 120, 180, 240].forEach((d) => { s += `<line x1="${n1(X(d))}" x2="${n1(X(d))}" y1="${ty - 4}" y2="${yb}" class="sk-izgara"/>` + S.t(X(d), yb + 19, String(d), { a: 'middle', c: 'm' }); });
      s += `<path d="M${tx} ${yb}H${tx + tw}" class="sk-eksen"/>` + S.t(tx + tw / 2, yb + 38, 'Duración de la isquemia con daño (min)', { a: 'middle' });
      s += S.cizgi([[X(p.dk), ty - 10], [X(p.dk), yb]], { renk: 'accent', w: 2.6 }) + S.daire(X(p.dk), ty - 12, 5, { dolgu: 'accent', renk: 'paper', w: 1.5 });
      R.forEach((q, i) => { const y = ty + rh * (bas ? i + 0.5 : i * 1.6 + 0.8);
        s += S.t(6, y + 5, q[0]);
        if (q[0] === 'Mono') s += `<defs><linearGradient id="kl32c-isk-g"><stop offset="0" style="stop-color:var(--warn)"/><stop offset="1" style="stop-color:var(--crit)"/></linearGradient></defs>` + dik(X(100), y - 8, X(240) - X(100), 16, 5, 'url(#kl32c-isk-g)') + S.t(X(170), y - 14, '&gt;100–240 min', { a: 'middle', c: 'b' });
        q[1].forEach((d) => { const ok = d === 97; s += S.daire(X(d), y, 6, { dolgu: ok ? 'ok' : 'crit', renk: 'paper', w: 2 }) + (ok ? S.t(X(d) - 14, y + 5, '97: muy poco', { a: 'end', renk: 'ok', c: 'b' }) : ''); }); });
      return s;
    },
    metin: (p) => p.y === 'bas'
      ? `<b>Presión sobre el ojo.</b> La presión reduce a la vez el flujo retiniano y el coroideo; probablemente el tiempo de tolerancia es menor. ${K8(1142)} ${p.dk < 20 ? 'El tiempo más corto con daño notificado en estudios en animales es de 20 minutos.' : p.dk < 60 ? 'En la rata y el ratón, un aumento de la PIO durante 20–60 minutos produjo daño.' : 'En el mono, 60 minutos de PIO alta junto con hipotensión causaron muerte de células ganglionares.'} ${K8(1143)} La palidez de la retina es esquemático y no indica un umbral de daño.`
      : `<b>Arteria ligada.</b> El flujo coroideo continúa y puede aportar algo de O₂ a la retina externa. ${K8(1142)} ${p.dk < 100 ? 'En el mono, a los 97 minutos había muy poco daño en la mácula; en la rata, 45–60 minutos fueron suficientes.' : p.dk < 240 ? 'En el mono, los tiempos de daño notificados van desde más de 100 hasta 240 minutos.' : 'En el mono, el daño a los 240 minutos fue profundo e irreversible.'} ${K8('1142–1143')} La palidez es esquemática y no indica el grado de daño.` });

  /* ---------- 4) başlık (resim) ---------- */
  VIZ.kl32c_baslik = (el) => SEKIL.cizim(el, { baslik: 'Paciente en prono con reposacabezas cuadrado de espuma y espejo, sección lateral',
    giris: `Toque un número o un nombre. En la imagen no hay gafas protectoras: el estrecho espacio entre las gafas y la espuma puede comprimir el ojo. ${K8('1143–1144')}`,
    gorunumler: [{ ad: 'Lateral', resim: '../img/klinik/32c-baslik.webp', en: 1024, boy: 683, noktalar: [
      { x: 116, y: 442, ad: 'Apoyo cuadrado de espuma', metin: `En la mayoría de los procedimientos en prono, la cabeza se coloca aquí en posición neutra y mirando directamente hacia abajo. ${K8(1144)}` },
      { x: 276, y: 404, ad: 'Hueco ocular', metin: `El ojo queda libre en la abertura del reposacabezas; el borde de espuma no debe tocar el globo ocular. ${K8('1143–1144')}` },
      { x: 344, y: 609, ad: 'Espejo', metin: `El espejo bajo el reposacabezas facilita ver los ojos durante toda la operación. ${K8(1144)}` },
      { x: 196, y: 350, ad: 'Contacto frontal', metin: `La posición de la cabeza y de los ojos se verifica aproximadamente cada 20 minutos. ${K8(1144)}` },
      { x: 655, y: 268, ad: 'Cuello', metin: `Se mantiene en posición neutra; la cabeza no debe deslizarse. En la cirugía cervical en prono, la fijación más eficaz es el cabezal con clavos. ${K8(1144)}` }
    ] }] });

  /* ---------- 5) optik disk iskemisi ---------- */
  VIZ.kl32c_disk = (el) => SEKIL.sahne(el, { vb: [640, 420], vbDar: [360, 350], hareket: true, baslik: 'Sección de la cabeza del nervio óptico: de la isquemia a la pérdida de axones',
    secenek: { id: 'd', ad: 'Disco', liste: [{ d: 'ola', ad: 'Disco normal' }, { d: 'kuc', ad: 'Disco pequeño' }] },
    param: [{ id: 'g', ad: 'Día', min: 0, max: 37, adim: 1, deger: 1 }],
    ciz: (S, t, p) => {
      const odem = (g) => (g <= 1 ? g * 0.95 : g <= 2 ? ara(0.95, 1, g - 1) : g <= 5 ? ara(1, 0, (g - 2) / 3) : 0);
      const kuc = p.d === 'kuc', g = p.g, od = odem(g), atr = sinir01((g - 6) / 31), c = 250, hw = kuc ? 34 : 58, hb = hw + 18 - atr * 10, cup = kuc ? 12 : 42;
      const k = S.dar ? 0.71 : 1.22, ox = S.dar ? 2 : 15, oy = S.dar ? -22 : -44, M = (x, y) => [x * k + ox, y * k + oy];
      const yc = 92 + cup * (1 - 0.9 * od) - 30 * od + atr * 12, ken = 90 - 30 * od + atr * 5;
      let s = '';
      [1, -1].forEach((q) => { const X = (x) => (q > 0 ? x : 500 - x), xe = c - hw; const bant = (y1, y2, f, kk) => yol(`M${X(8)} ${y1}L${X(xe + 2)} ${y1}L${X(xe + 2)} ${y2}L${X(8)} ${y2}Z`, f, kk, 1.2);
        s += bant(136, 172, v('skl'), v('skl-k')); for (let i = 0; i < 4; i++) s += yol(`M${X(12)} ${143 + i * 7}Q${X(90)} ${147 + i * 7} ${X(xe - 4)} ${143 + i * 7}`, 'none', v('skl-k'), 0.8, 'opacity:.6');
        s += bant(123, 136, v('kor'), v('kor-k')); for (let i = 0; i < 9; i++) if (18 + i * 18 < xe - 8) s += elp(X(18 + i * 18), 129.5, 6, 3.6, v('art'), v('art-k'), 1);
        s += bant(94, 123, v('ret'), v('ret-k')); for (let i = 0; i < 34; i++) if (14 + i * 6 < xe - 6) s += elp(X(14 + i * 6), 112 + (i % 3) * 3, 1.9, 1.9, v('hc'), '', 0, 'opacity:.8') + yol(`M${X(14 + i * 6)} 119L${X(14 + i * 6)} 122.5`, 'none', v('hc-k'), 1.4); });
      /* sinir ve disk yüzeyi */
      s += yol(`M${c - hw - 34} 94C${c - hw - 14} ${n1(ken)} ${c - hw * 0.55} ${n1(ken)} ${c} ${n1(yc)}C${c + hw * 0.55} ${n1(ken)} ${c + hw + 14} ${n1(ken)} ${c + hw + 34} 94C${c + hw + 4} 98 ${c + hw} 112 ${c + hw} 136L${c + hw} 170C${c + hw} 186 ${c + hb} 186 ${c + hb} 204L${c + hb} 300L${c - hb} 300L${c - hb} 204C${c - hb} 186 ${c - hw} 186 ${c - hw} 170L${c - hw} 136C${c - hw} 112 ${c - hw - 4} 98 ${c - hw - 34} 94Z`, atr > 0.4 ? v('sol') : v('sin'), v('sin-k'), 1.8);
      if (od > 0.05) s += yol(`M${c - hw} 136C${c - hw} 112 ${c - hw} 100 ${c - hw - 20} 92C${c - hw - 8} ${n1(ken + 3)} ${c - hw * 0.55} ${n1(ken + 3)} ${c} ${n1(yc + 3)}C${c + hw * 0.55} ${n1(ken + 3)} ${c + hw + 8} ${n1(ken + 3)} ${c + hw + 20} 92C${c + hw} 100 ${c + hw} 112 ${c + hw} 136Z`, v('bos'), '', 0, `opacity:${n1(od * 0.75)}`);
      /* septalar */
      for (let i = 0; i < 4; i++) { const x = c + (i - 1.5) * hb * 0.5; s += yol(`M${n1(x)} 190L${n1(x)} 300`, 'none', v('dur-k'), 1.4 + atr * 5, 'stroke-linecap:butt;opacity:.75'); }
      /* santral damarlar */
      s += damar(`M${c + 5} 300L${c + 5} ${n1(yc + 8)}C${c + 6} ${n1(yc)} ${c + 24} ${n1(ken + 4)} ${c + hw + 30} 92`, 3.4, 'ven') + damar(`M${c - 4} 300L${c - 4} ${n1(yc + 8)}C${c - 6} ${n1(yc)} ${c - 24} ${n1(ken + 4)} ${c - hw - 30} 92`, 3, 'art');
      /* aksonlar ve ganglion hücreleri */
      const olu = { 1: 1, 4: 1, 6: 1, 8: 1 };
      for (let i = 0; i < 10; i++) {
        const sol = i < 5, x = sol ? 22 + i * ((c - hw - 60) / 4) : 478 - (9 - i) * ((c - hw - 60) / 4), ln = c - hw + 8 + i * (2 * hw - 16) / 9, l2 = c + (ln - c) * (hb / hw), kx = sol ? c - hw - 26 : c + hw + 26, yok = olu[i] && atr > 0.5;
        const w = 2 + 2.6 * od + (g === 5 || g === 6 ? 1 : 0), d = `M${n1(x)} 90L${kx} 90C${sol ? c - hw : c + hw} ${n1(ken + 4)} ${n1(ln)} ${n1(ken + 10)} ${n1(ln)} 136L${n1(ln)} 170C${n1(ln)} 186 ${n1(l2)} 186 ${n1(l2)} 206L${n1(l2)} 300`;
        const parca = g >= 6 && g < 20 ? 'stroke-dasharray:9 6;stroke-linecap:round' : '';
        s += yol(d, 'none', yok ? v('isk') : v('hc-k'), yok ? 1.2 : w + 1.2, yok ? 'stroke-dasharray:2 6;opacity:.5' : parca) + (yok ? '' : yol(d, 'none', v('sin'), w * 0.55, parca));
        s += yok ? elp(x, 95, 7, 7, 'none', v('isk'), 1.4, 'stroke-dasharray:3 3') : elp(x, 95, 8, 7.5, v('hc'), v('hc-k'), 1.3) + elp(x, 95, 3, 3, v('hc-k'), '');
        const on = [[x, 90], [kx, 90], [ln, n1(ken + 26)], [ln, 144]];
        if (!yok && g < 6) s += kuc ? S.akis(on, t + i * 0.4, { n: 2, r: 2.6, hiz: 0.12, renk: 'accent' }) + [0, 1, 2, 3].map((j) => elp(ln + (j % 2 ? 1.4 : -1.4), 143 - j * 5, 2.6, 2.6, 'var(--accent)', 'var(--paper)', 0.7)).join('') : S.akis(on.concat([[ln, 172], [l2, 204], [l2, 298]]), t + i * 0.4, { n: od > 0.5 ? 2 : 3, r: 2.6, hiz: 0.09, renk: 'accent' });
      }
      /* lamina kribroza */
      for (let i = 0; i < 11; i++) { const x = c - hw + 8 + (i - 0.5) * (2 * hw - 16) / 9, w = Math.max(3, (2 * hw - 16) / 9 - 5); s += dik(x - w / 2, 150, w, 14, 2, v('lam'), v('dur-k'), 0.7); }
      /* kısa arka siliyer arterler */
      const sonme = g === 0 ? 1 - sinir01((t % 8) / 5) : 0;
      [1, -1].forEach((q) => { const X = (x) => (q > 0 ? x : 500 - x), xe = c - hw; const d = `M${X(40)} 262C${X(96)} 258 ${X(xe - 44)} 224 ${X(xe - 26)} 186C${X(xe - 20)} 166 ${X(xe - 12)} 146 ${X(xe + 8)} 130`;
        s += damar(d, 6, 'art', sonme < 0.05) + (sonme > 0.05 ? kan(S, [[X(40), 262], [X(96), 254], [X(xe - 44), 220], [X(xe - 26), 186], [X(xe + 8), 130]], t, { r: 2.2, n: 6, hiz: 0.12 + 0.12 * sonme }) : '');
        s += `<g style="opacity:${n1(1 - sonme)}">` + elp(X(xe - 30), 196, 7, 6, v('kor-k'), 'var(--crit)', 2) + elp(X(xe - 31), 195, 2.4, 2, v('art')) + '</g>'; });
      let o = `<defs><clipPath id="kl32c-dsk"><rect x="8" y="44" width="484" height="256" rx="8"/></clipPath></defs>` + grp(`translate(${ox} ${oy}) scale(${k})`, `<g clip-path="url(#kl32c-dsk)">${s}</g>`);
      const et = (yazi, x, y, hx, hy, a) => { const q = M(hx, hy); return kilavuz(S, [a === 'e' ? x - yazi.length * 6.9 - 3 : x + (a ? 0 : -3), y - 5], q) + S.daire(q[0], q[1], 2.4, { dolgu: 'ink', renk: 'paper', w: 1 }) + S.t(x, y, yazi, { a: a === 'e' ? 'end' : undefined }); };
      const bx = S.dar ? 354 : 622;
      const by = S.dar ? [124, 142, 160, 178] : [192, 216, 240, 266];
      o += et('Retina', bx, by[0], 462, 112, 'e') + et('Coroides', bx, by[1], S.dar ? 420 : 436, 130, 'e') + et('Esclera', bx, by[2], S.dar ? 378 : 406, 158, 'e') + et('Lámina', bx, by[3], c + hw - 4, 157, 'e');
      const q = M(60, 262); o += S.t(S.dar ? 4 : 24, q[1] + (S.dar ? 17 : 24), S.dar ? ['Arteria ciliar', 'posterior corta'] : ['Arteria ciliar posterior corta']);
      if (kuc) o += rozet(S, ...(S.dar ? [180, 12] : [320, 22]), 'abertura estrecha: axones apiñados', { w: S.dar ? 220 : 230 });
      /* ödem çizgisi */
      const tx = S.dar ? 14 : 40, tw = S.dar ? 330 : 560, ty = S.dar ? 298 : 378, th = S.dar ? 46 : 46, X = (z) => tx + z / 37 * tw, pts = []; for (let z = 0; z <= 37; z += 0.25) pts.push([X(z), ty - odem(z) * th]);
      o += S.cizgi([[tx, ty]].concat(pts, [[tx + tw, ty]]), { dolgu: 'basic-soft', renk: 'basic', w: 2 }) + `<path d="M${tx} ${ty}H${tx + tw}" class="sk-eksen"/>` + S.t(X(S.dar ? 5.5 : 4.6), ty - 26, 'Edema del disco (esquemático)', { renk: 'basic', c: 'b' });
      (S.dar ? [[-0.6, '0'], [1.9, '1–2'], [5.9, '5–6'], [37, '37']] : [[0, '0'], [1, '1'], [2, '2'], [5, '5'], [6, '6'], [37, '37']]).forEach((z) => { o += S.t(X(z[0]), ty + 18, z[1], { a: z[0] === 37 ? 'end' : 'middle', c: 'm' }); });
      o += S.t(X(20), ty + 18, S.dar ? 'día' : 'días (modelo en roedores)', { a: 'middle', c: 'm' }) + S.cizgi([[X(g), ty - th - 6], [X(g), ty + 3]], { renk: 'crit', w: 2.6 }) + S.daire(X(g), ty - odem(g) * th, 5.5, { dolgu: 'crit', renk: 'paper', w: 2 });
      return o;
    },
    metin: (p) => { const g = p.g;
      const m = g === 0 ? `El vaso se ocluye; la circulación del nervio óptico desaparece en 30 minutos. ${K8(1144)}` : g <= 2 ? `El edema alcanza su máximo los días 1–2: el disco se hincha y los axones se engrosan. ${K8(1144)}` : g < 5 ? `El edema se resuelve; desaparece en 5 días. Los días intermedios son esquemáticos. ${K8(1144)}` : g === 5 ? `El edema se ha resuelto. ${K8(1144)}` : g === 6 ? `Los axones del nervio óptico se hinchan y colapsan. ${K8('1144–1145')}` : g < 37 ? `Se muestran la pérdida de axones y el engrosamiento septal. Los días intermedios son esquemáticos. ${K8('1144–1145')}` : `Las células ganglionares de la retina han disminuido aproximadamente un 40% (4 de cada 10 células); los tabiques se engrosan en el centro. ${K8(1145)}`;
      return `<b>Día ${g}.</b> ${m}${p.d === 'kuc' ? ` <b>Disco pequeño:</b> una abertura estrecha puede comprimir los axones e impedir el flujo axoplásmico. ${K8(1145)} En 5 de los 17 pacientes de Nuttall, la relación excavación/disco era inferior a 0,3. ${K8(1148)}` : ''}`; } });

  /* ---------- 6) ayırıcı tanı ---------- */
  function fundus(cx, cy, R, tip) {
    const id = 'kl32c-fu-' + tip, srao = tip === 'srao', aion = tip === 'aion', rado = tip === 'rado', inc = srao ? 0.5 : 1;
    const A = '#B5222B', V = '#6E1420';
    let s = `<defs><clipPath id="${id}"><circle r="100"/></clipPath>
      <radialGradient id="${id}-z" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="${srao ? '#F1D9BE' : '#D9713C'}"/><stop offset=".55" stop-color="${srao ? '#EBCDB0' : '#CF6233'}"/><stop offset="1" stop-color="${srao ? '#C99A78' : '#96381C'}"/></radialGradient>
      <radialGradient id="${id}-m"><stop offset="0" stop-color="${srao ? '#A5121C' : '#7E2A14'}" stop-opacity="${srao ? 1 : 0.85}"/><stop offset="${srao ? '.55' : '.3'}" stop-color="${srao ? '#C0202A' : '#93371B'}" stop-opacity="${srao ? 0.95 : 0.55}"/><stop offset="1" stop-color="#A5431F" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}-d"><stop offset="0" stop-color="#FFF6DC"/><stop offset=".45" stop-color="${aion ? '#F6E7CF' : '#F7D9A6'}"/><stop offset="${aion ? '.6' : '.9'}" stop-color="${aion ? '#EFD8BC' : '#EFAF78'}"/><stop offset="1" stop-color="${aion ? '#E7B58F' : '#E08F57'}" stop-opacity="${aion ? 0 : 1}"/></radialGradient>
      <radialGradient id="${id}-b"><stop offset="0" stop-color="#F7EBDA" stop-opacity=".96"/><stop offset=".7" stop-color="#F3DFC8" stop-opacity=".85"/><stop offset="1" stop-color="#EFD3B6" stop-opacity="0"/></radialGradient></defs>`;
    let g = `<rect x="-100" y="-100" width="200" height="200" fill="url(#${id}-z)"/>`;
    for (let i = 0; i < 26; i++) { const a = i * 137.5, r = 14 + (i * 31) % 82, q = pol(r, a); g += `<path d="M${n1(q[0])} ${n1(q[1])}q${8 + i % 9} ${(i % 5) * 3 - 6} ${16 + i % 12} ${(i % 7) * 3 - 9}" style="fill:none;stroke:${srao ? '#D7AB88' : '#B94F28'};stroke-width:2.4;opacity:.32"/>`; }
    if (rado) g += `<path d="M10 -44C-12 -66 -48 -82 -90 -74L-104 -20C-76 -18 -48 -20 -26 -26C-10 -30 4 -34 10 -44Z" fill="url(#${id}-b)" style="filter:blur(3px)"/>`;
    g += `<circle cx="-12" cy="3" r="${srao ? 12 : 24}" fill="url(#${id}-m)"/>`;
    const b = (d, w, c) => `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${n1(w)};stroke-linecap:round"/>`;
    const dal = (c, w, m) => [1, -1].map((q) => { const Y = (y) => n1(y * q + 2); return b(`M44 ${Y(-2 - m)}C40 ${Y(-30 - m)} 24 ${Y(-48 - m)} -8 ${Y(-52 - m)}C-38 ${Y(-55 - m)} -64 ${Y(-46 - m)} -96 ${Y(-24 - m)}`, w, c) + b(`M12 ${Y(-49 - m)}C-8 ${Y(-66 - m)} -26 ${Y(-74 - m)} -50 ${Y(-84 - m)}`, w * 0.65, c) + b(`M-34 ${Y(-53 - m)}C-46 ${Y(-42 - m)} -52 ${Y(-30 - m)} -56 ${Y(-18 - m)}`, w * 0.5, c) + b(`M45 ${Y(-3 - m)}C52 ${Y(-26 - m)} 66 ${Y(-46 - m)} 78 ${Y(-66 - m)}`, w * 0.75, c) + b(`M56 ${Y(-28 - m)}C68 ${Y(-30 - m)} 80 ${Y(-28 - m)} 96 ${Y(-20 - m)}`, w * 0.45, c) + b(`M6 ${Y(-51 - m)}C2 ${Y(-38 - m)} -4 ${Y(-28 - m)} -12 ${Y(-22 - m)}`, w * 0.38, c); }).join('');
    g += dal(V, 4, 5) + dal(A, 2.7 * inc, -1);
    if (rado) g += b('M10 -47C-12 -53 -38 -54 -64 -44C-78 -39 -88 -32 -96 -24', 2.8, '#EBCDB0') + b('M10 -47C-12 -53 -38 -54 -64 -44C-78 -39 -88 -32 -96 -24', 1, A);
    g += `<circle cx="46" cy="2" r="${aion ? 29 : 16}" fill="url(#${id}-d)"/>` + (aion ? '' : `<circle cx="45" cy="2" r="6" fill="#FFF7DF"/><circle cx="46" cy="2" r="16" style="fill:none;stroke:#C9713F;stroke-width:1"/>`);
    g += b('M44 0C42 -8 41 -14 39 -20M46 4C43 12 42 18 39 24', 2.6 * inc, A) + b('M47 -1C46 -10 46 -16 43 -24M48 5C47 14 46 20 43 28', 3.2, V);
    if (aion) [-150, -100, -62, 25, 74, 118, 165].forEach((a, i) => { const r1 = 17, r2 = 31 + (i % 3) * 5, p1 = pol(r1, a - 5), p2 = pol(r2, a), p3 = pol(r1, a + 7), m = pol(r2 - 4, a + 9); g += `<path d="M${n1(46 + p1[0])} ${n1(2 + p1[1])}L${n1(46 + p2[0])} ${n1(2 + p2[1])}L${n1(46 + pol(r2 - 8, a + 4)[0])} ${n1(2 + pol(r2 - 8, a + 4)[1])}L${n1(46 + m[0])} ${n1(2 + m[1])}L${n1(46 + p3[0])} ${n1(2 + p3[1])}Z" style="fill:#A3131F;opacity:.9"/>`; });
    if (rado) g += `<ellipse cx="11" cy="-47" rx="5" ry="3.4" transform="rotate(20 11 -47)" style="fill:#FFF3A8;stroke:#C98B1E;stroke-width:1"/>`;
    s += `<g clip-path="url(#${id})">${g}</g><circle r="100" style="fill:none;stroke:var(--ink);stroke-width:2.4"/>`;
    return grp(`translate(${cx} ${cy}) scale(${R / 100})`, s);
  }
  const iris = (x, y, r, pr) => { let s = elp(x, y, r, r, v('iri'), v('iri-k'), 2); for (let i = 0; i < 36; i++) { const a = pol(1, i * 10); s += yol(`M${n1(x + a[0] * (pr + 1))} ${n1(y + a[1] * (pr + 1))}L${n1(x + a[0] * r * (i % 2 ? 0.93 : 0.78))} ${n1(y + a[1] * r * (i % 2 ? 0.93 : 0.78))}`, 'none', v('iri-k'), 0.9, 'opacity:.6'); } return s + `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(pr)}" style="fill:#0B0B0D"/><circle cx="${n1(x - r * 0.28)}" cy="${n1(y - r * 0.3)}" r="${n1(r * 0.1)}" style="fill:#fff;opacity:.9"/>`; };
  /* ışık kalemi: ucu (x,y), yukarı doğru; ışık aşağı */
  const fener = (x, y, boy = 40) => yol(`M${n1(x - 6)} ${n1(y)}L${n1(x - 17)} ${n1(y + boy)}L${n1(x + 17)} ${n1(y + boy)}L${n1(x + 6)} ${n1(y)}Z`, '#FFE27A', '', 0, 'opacity:.5') + dik(x - 6, y - 34, 12, 26, 3, v('mtl'), v('mtl-k'), 1.4) + dik(x - 8, y - 11, 16, 11, 2, v('mtl-k'), v('mtl-k'), 1) + dik(x - 3, y - 39, 6, 6, 1.5, 'var(--crit)');
  VIZ.kl32c_tani = (el) => SEKIL.sahne(el, { vb: [640, 300], vbDar: [360, 470], hareket: true, baslik: 'Fondo de ojo, respuesta pupilar y campo visual en cinco diagnósticos',
    secenek: { id: 'd', ad: 'Diagnóstico', liste: [{ d: 'aion', ad: 'NOIA' }, { d: 'pion', ad: 'NOIP' }, { d: 'kort', ad: 'Cortical' }, { d: 'srao', ad: 'OACR' }, { d: 'rado', ad: 'ORAR' }] },
    ciz: (S, t, p) => {
      const d = p.d, fx = S.dar ? 180 : 128, fy = S.dar ? 134 : 150, fr = S.dar ? 100 : 106;
      let s = S.t(fx, 20, 'Fondo de ojo (izq.)', { a: 'middle', c: 'b' }) + fundus(fx, fy, fr, d);
      const alt = { aion: 'disco edematoso, hemorrágico', pion: 'normal al inicio', kort: 'normal', srao: 'retina pálida, mancha rojo cereza', rado: 'blanco más allá del émbolo' }[d];
      s += S.t(fx, fy + fr + 22, alt, { a: 'middle' });
      /* pupil: sallanan ışık */
      const px = S.dar ? 88 : 350, py = S.dar ? 378 : 168, r = S.dar ? 30 : 36, ay = S.dar ? 38 : 46, c = t % 6, hasta = c >= 3, u = sinir01((c % 3) / 0.7), L = S.dar ? 3.2 : 4;
      const dar = r * 0.26, gen = r * 0.62, anormal = d !== 'kort', hed = (h) => (h && anormal ? gen : dar), pr = ara(hed(!hasta), hed(hasta), u);
      const x1 = px - ay, x2 = px + ay, lx = ara(hasta ? x1 : x2, hasta ? x2 : x1, sinir01((c % 3) / 0.35));
      s += S.t(px, S.dar ? 290 : 20, 'Pupila', { a: 'middle', c: 'b' }) + iris(x1, py, r, pr) + iris(x2, py, r, pr) + fener(lx, py - r - L, r + 4);
      s += S.t(x1, py + r + 18, anormal ? 'intacto' : 'derecho', { a: 'middle', c: 'm' }) + S.t(x2, py + r + 18, anormal ? 'afectado' : 'sol', { a: 'middle', c: 'm', renk: anormal ? 'crit' : undefined });
      const py2 = { aion: 'DPAR o sin respuesta', pion: 'DPAR o sin respuesta', kort: 'respuesta normal', srao: 'DPAR o sin respuesta', rado: 'normal o DPAR' }[d];
      s += S.t(px, S.dar ? 458 : 278, py2, { a: 'middle', c: 'b', renk: d === 'kort' ? 'ok' : 'crit' });
      /* görme alanı */
      const gx = S.dar ? 272 : 530, gy = S.dar ? 374 : 150, gr = d === 'kort' ? (S.dar ? 36 : 46) : S.dar ? 56 : 84;
      const alan = (x, y, rr, id) => { let q = `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${rr}"/></clipPath></defs>` + `<circle cx="${x}" cy="${y}" r="${rr}" style="fill:#F4E9C6;stroke:var(--ink);stroke-width:2"/>`; const kr = (w) => `<g clip-path="url(#${id})">${w}</g>`, ko = '#3A3440';
        if (d === 'aion') q += kr(dik(x - rr, y + 2, 2 * rr, rr, 0, ko, '', 0, 'opacity:.88'));
        if (d === 'pion' || d === 'srao') q += kr(dik(x - rr, y - rr, 2 * rr, 2 * rr, 0, ko, '', 0, 'opacity:.92'));
        if (d === 'kort') q += kr(dik(x - rr, y - rr, rr, 2 * rr, 0, ko, '', 0, 'opacity:.88'));
        if (d === 'rado') q += kr(grp(`translate(${2 * x} 0) scale(-1 1)`, yol(`M${x - 4} ${y + 6}C${n1(x - rr * 0.3)} ${y + 2} ${n1(x - rr * 0.62)} ${n1(y + rr * 0.1)} ${n1(x - rr * 0.68)} ${n1(y + rr * 0.3)}C${n1(x - rr * 0.6)} ${n1(y + rr * 0.6)} ${n1(x - rr * 0.2)} ${n1(y + rr * 0.6)} ${x - 4} ${y + 6}Z`, ko, '', 0, 'opacity:.9')));
        [0.33, 0.66].forEach((z) => { q += `<circle cx="${x}" cy="${y}" r="${n1(rr * z)}" style="fill:none;stroke:var(--muted);stroke-width:1;opacity:.6"/>`; });
        return q + S.cizgi([[x - rr, y], [x + rr, y]], { renk: 'muted', w: 1 }) + S.cizgi([[x, y - rr], [x, y + rr]], { renk: 'muted', w: 1 }); };
      s += S.t(gx, S.dar ? 290 : 20, 'Campo visual', { a: 'middle', c: 'b' });
      if (d === 'kort') s += alan(gx - gr - 3, gy, gr, 'kl32c-al1') + alan(gx + gr + 3, gy, gr, 'kl32c-al2') + S.t(gx - gr - 3, gy + gr + 18, 'sol', { a: 'middle', c: 'm' }) + S.t(gx + gr + 3, gy + gr + 18, 'derecho', { a: 'middle', c: 'm' });
      else s += alan(gx, gy, gr, 'kl32c-al1');
      s += S.t(gx, S.dar ? 458 : 278, { aion: 'pérdida altitudinal', pion: 'a menudo sin percepción de luz', kort: 'hemianopsia', srao: 'generalmente ciego', rado: 'escotoma' }[d], { a: 'middle', c: 'b' });
      return s;
    },
    metin: (p) => ({
      aion: `<b>NOIA.</b> El disco es pálido, edematoso y con hemorragias en llama; puede perderse la mitad superior o inferior del campo. En fase tardía se desarrolla atrofia óptica.`,
      pion: `<b>NOIP.</b> Pese a la pérdida visual grave, el disco y la retina son normales al principio; la respuesta pupilar está alterada. En fase tardía se desarrolla atrofia óptica.`,
      kort: `<b>Ceguera cortical.</b> El fondo de ojo y el reflejo luminoso son normales; la pérdida de campo depende de la localización de la lesión. El dibujo ejemplifica la pérdida del mismo lado en ambos ojos.`,
      srao: `<b>OACR.</b> La retina es pálida y edematosa, la mácula es de color rojo cereza y las arterias estrechas; el ojo suele estar ciego. En fase tardía se desarrolla atrofia óptica.`,
      rado: `<b>OARR.</b> La zona irrigada por la rama ocluida se vuelve blanquecina y puede verse un émbolo en el vaso. Hay escotoma y la periferia suele ser normal. En fase tardía se desarrolla atrofia óptica.`
    }[p.d]) + `${p.d === 'kort' ? '' : ' En el dibujo de la pupila, la luz pasa de un ojo a otro; al llegar al ojo afectado, ambas pupilas se dilatan (ejemplo de DPAR unilateral).'} ${K8(1142)}` });

  /* ---------- 7) risk etkenleri ---------- */
  const RISK = [
    { d: 'e', ad: 'Varón', oo: 2.53, a: 1.35, b: 4.91, p: '0,005' },
    { d: 'o', ad: 'Obesidad', oo: 2.83, a: 1.52, b: 5.39, p: '0,001' },
    { d: 'w', ad: 'Marco de Wilson', oo: 4.3, a: 2.13, b: 8.75, p: '&lt;0,001' },
    { d: 's', ad: 'Anestesia, por hora', k: 'Duración (h)', oo: 1.39, a: 1.22, b: 1.58, p: '&lt;0,001' },
    { d: 'k', ad: 'Sangrado, por 1 L', k: 'Sangrado (L)', oo: 1.34, a: 1.13, b: 1.61, p: '0,001' },
    { d: 'l', ad: 'Coloides, por cada 5%', k: 'Fr. de coloides', oo: 0.67, a: 0.52, b: 0.82, p: '&lt;0,001' }
  ];
  const IKON = {
    e: () => `<circle cx="-3" cy="4" r="9" style="fill:${'var(--c-basic-soft)'};stroke:var(--c-basic);stroke-width:3"/>` + yol('M4 -3L13 -12M5 -12L13 -12L13 -4', 'none', 'var(--c-basic)', 3),
    o: () => dik(-14, -11, 28, 24, 5, v('kop'), v('kop-k'), 1.6) + yol('M-9 -1A9 9 0 0 1 9 -1Z', 'var(--paper)', v('kop-k'), 1.3) + yol('M0 -1L6 -7', 'none', 'var(--crit)', 2),
    w: () => yol('M-17 10C-12 -12 12 -12 17 10', 'none', v('kop-k'), 9) + yol('M-17 10C-12 -12 12 -12 17 10', 'none', v('kop'), 6) + yol('M-19 14L19 14', 'none', v('mtl'), 4),
    s: () => elp(0, 1, 13, 13, 'var(--paper)', v('mtl'), 3) + yol('M0 -7L0 1L6 5', 'none', 'var(--ink)', 2.2) + yol('M0 -14L0 -17', 'none', v('mtl'), 4),
    k: () => yol('M0 -15C6 -5 11 0 11 6A11 10 0 0 1 -11 6C-11 0 -6 -5 0 -15Z', v('art'), v('art-k'), 1.6) + yol('M-5 6C-5 10 -2 12 1 12', 'none', 'rgba(255,255,255,.7)', 2),
    l: () => yol('M-9 -14L9 -14L11 6C10 12 4 13 2 13L-2 13C-4 13 -10 12 -11 6Z', v('len'), v('kno-k'), 1.6) + yol('M-10.5 -2L10.5 -2L11 6C10 12 4 13 2 13L-2 13C-4 13 -10 12 -11 6Z', 'var(--warn)', '', 0, 'opacity:.55') + yol('M0 13L0 19M-3 -17L3 -17', 'none', v('kno-k'), 2.4)
  };
  VIZ.kl32c_risk = (el) => {
    const don = SEKIL.sahne(el, { vb: [640, 378], vbDar: [360, 452], baslik: 'Factores de riesgo de NOI en la fusión lumbar, gráfico de OR',
      secenek: { id: 'r', ad: 'Factor', liste: RISK.map((r) => ({ d: r.d, ad: r.k || r.ad })) },
      ciz: (S, t, p) => {
        const x0 = S.dar ? 48 : 206, x1 = S.dar ? 346 : 492, top = 34, h = S.dar ? 61 : 47, yb = top + h * 6, X = (z) => x0 + Math.log2(z / 0.5) / Math.log2(20) * (x1 - x0);
        let s = `<rect x="${x0}" y="${top}" width="${n1(X(1) - x0)}" height="${h * 6}" style="fill:var(--ok-soft);opacity:.75"/><rect x="${n1(X(1))}" y="${top}" width="${n1(x1 - X(1))}" height="${h * 6}" style="fill:var(--crit-soft);opacity:.55"/>`;
        s += S.t(X(1) - 6, 22, '← disminuye', { a: 'end', renk: 'ok', c: 'b' }) + S.t(X(1) + 6, 22, 'la probabilidad aumenta →', { renk: 'crit', c: 'b' });
        [0.5, 1, 2, 4, 8].forEach((z) => { s += `<line x1="${n1(X(z))}" x2="${n1(X(z))}" y1="${top}" y2="${yb}" class="sk-izgara"/>` + S.t(X(z), yb + 18, tr(z), { a: 'middle', c: 'm' }); });
        s += S.cizgi([[X(1), top], [X(1), yb]], { w: 2 }) + `<path d="M${x0} ${yb}H${x1}" class="sk-eksen"/>` + S.t((x0 + x1) / 2, yb + 38, 'OR (escala logarítmica)', { a: 'middle' });
        RISK.forEach((r, i) => { const y = top + h * i, ym = y + (S.dar ? 42 : h / 2), on = p.r === r.d, c = r.oo < 1 ? 'ok' : 'crit', ok2 = `${tr(r.oo.toFixed(2))} (${tr(r.a.toFixed(2))}–${tr(r.b.toFixed(2))})`;
          let q = `<rect x="2" y="${y + 2}" width="${S.dar ? 356 : 636}" height="${h - 4}" rx="8" style="fill:${on ? 'var(--accent-soft)' : 'transparent'};stroke:${on ? 'var(--accent)' : 'none'};stroke-width:1.6;opacity:${on ? 0.9 : 1}"/>`;
          q += grp(`translate(24 ${y + h / 2})`, IKON[r.d]()) + (S.dar ? S.t(50, y + 20, r.ad, { c: on ? 'b' : '' }) + S.t(352, y + 20, ok2, { a: 'end', c: 'b' }) : S.t(50, ym + 5, r.ad, { c: on ? 'b' : '' }) + S.t(502, ym + 5, ok2, { c: 'b' }));
          q += S.cizgi([[X(r.a), ym], [X(r.b), ym]], { renk: c, w: on ? 4 : 2.6 }) + [r.a, r.b].map((z) => S.cizgi([[X(z), ym - 6], [X(z), ym + 6]], { renk: c, w: 2.4 })).join('') + dik(X(r.oo) - (on ? 8 : 6), ym - (on ? 8 : 6), on ? 16 : 12, on ? 16 : 12, 2, SEKIL.renk(c), 'var(--paper)', 2);
          s += `<g class="kl32c-sec" data-r="${r.d}">${q}</g>`; });
        return s;
      },
      metin: (p) => { const r = RISK.find((z) => z.d === p.r); return `<b>${r.ad}.</b> OR ${tr(r.oo.toFixed(2))} (${tr(r.a.toFixed(2))}–${tr(r.b.toFixed(2))}), p ${/lt/.test(r.p) ? r.p : '= ' + r.p}. ${r.oo < 1 ? 'Cuanto mayor es la fracción de coloide en la reposición no sanguínea, menor es la probabilidad de NOI.' : 'Este factor se asocia de forma independiente con una mayor probabilidad de NOI.'} ${K8(1147)}`; } });
    el.addEventListener('click', (e) => { const g = e.target.closest('[data-r]'); if (g) el.querySelector(`[data-s="${g.dataset.r}"]`).click(); });
    return don;
  };

  /* ---------- 8) Wilson çerçevesinde baş (resim) ---------- */
  VIZ.kl32c_pozisyon = (el) => SEKIL.cizim(el, { baslik: 'Paciente en prono sobre un marco de Wilson: la cabeza frente al nivel del corazón',
    giris: `En las dos vistas, compare la altura de la cabeza (1) con la del corazón (2). En la mesa de Jackson, en cambio, la cabeza se mantiene al mismo nivel que la espalda. ${K8(1149)}`,
    gorunumler: [
      { ad: 'Cabeza por debajo del corazón', resim: '../img/klinik/32c-wilson.webp', en: 1024, boy: 683, noktalar: [
        { x: 71, y: 288, ad: 'Cabeza: por debajo del corazón', metin: `En el marco de Wilson, la cabeza puede quedar por debajo de la espalda; eso no es lo deseado. En la cirugía de columna en prono, la cabeza debe estar al mismo nivel que el corazón o más alta. ${K8(1149)}` },
        { x: 254, y: 253, ad: 'Nivel del corazón', metin: `La altura de la cabeza se valora respecto a este nivel. ${K8(1149)}` },
        { x: 393, y: 151, ad: 'Dorso (cima)', metin: `El marco arqueado eleva la espalda; la cabeza queda baja. ${K8(1149)}` },
        { x: 405, y: 272, ad: 'Marco de Wilson', metin: `Es un factor de riesgo independiente de NOI en la fusión lumbar: OR 4,30 (2,13–8,75). ${K8(1147)}` },
        { x: 603, y: 393, ad: 'Mesa quirúrgica', metin: `Inclinar la mesa en Trendelenburg inverso es una forma de elevar la cabeza. ${K8(1149)}` }
      ] },
      { ad: 'Cabeza elevada', resim: '../img/klinik/32c-wilson-duzeltme.webp', en: 1024, boy: 683, noktalar: [
        { x: 78, y: 254, ad: 'Cabeza: a la altura del corazón', metin: `La cabeza está en posición neutra y al mismo nivel que el corazón; también puede estar más alta. ${K8(1149)}` },
        { x: 254, y: 254, ad: 'Nivel del corazón', metin: `Ahora la cabeza y el corazón están a la misma altura. ${K8(1149)}` },
        { x: 78, y: 337, ad: 'Almohada', metin: `En el marco de Wilson, la cabeza se eleva con una almohada. El ojo debe quedar libre en la abertura. ${K8('1144, 1149')}` },
        { x: 405, y: 272, ad: 'Marco de Wilson', metin: `El marco es el mismo; solo cambia la altura de la cabeza. ${K8(1149)}` }
      ] }
    ] });

  /* ---------- 9) pron pozisyonda GİB ---------- */
  VIZ.kl32c_gib = (el) => { const G = { s: { x: -0.8, y: 13, e: 1, ad: 'Supino' }, b: { x: 0, y: 27, e: 2, ad: 'Recién en prono' }, u: { x: 5, y: 40, e: 2, ad: 'Prono a las 5 h' } };
    return SEKIL.sahne(el, { vb: [640, 350], vbDar: [360, 500], hareket: true, baslik: 'Presión intraocular en decúbito prono bajo anestesia',
      secenek: { id: 'o', ad: 'Medición', liste: [{ d: 's', ad: 'Supino' }, { d: 'b', ad: 'Recién en prono' }, { d: 'u', ad: 'Prono a las 5 h' }] },
      ciz: (S, t, p) => {
        const x0 = 52, x1 = S.dar ? 344 : 372, y0 = 20, y1 = S.dar ? 250 : 290, X = (z) => x0 + (z + 1.2) / 6.6 * (x1 - x0), Y = (z) => y1 - z / 50 * (y1 - y0), q = G[p.o];
        let s = '';
        [0, 10, 20, 30, 40, 50].forEach((z) => { s += `<line x1="${x0}" x2="${x1}" y1="${n1(Y(z))}" y2="${n1(Y(z))}" class="sk-izgara"/>` + S.t(x0 - 8, Y(z) + 5, String(z), { a: 'end', c: 'm' }); });
        s += dik(x0, y0, X(-0.4) - x0, y1 - y0, 0, 'var(--c-basic-soft)', '', 0, 'opacity:.6') + `<path d="M${x0} ${y0}V${y1}H${x1}" class="sk-eksen"/>` + S.t(X(-0.8), y1 + 19, 'supino', { a: 'middle', c: 'm' });
        [0, 1, 2, 3, 4, 5].forEach((z) => { s += S.t(X(z), y1 + 19, String(z), { a: 'middle', c: 'm' }); });
        s += S.t((X(0) + x1) / 2, y1 + 40, 'Tiempo en decúbito prono (h)', { a: 'middle' }) + S.t(14, (y0 + y1) / 2, 'PIO (mmHg)', { a: 'middle', r: -90 });
        s += S.cizgi([[X(-0.8), Y(13)], [X(0), Y(27)], [X(5), Y(40)]], { renk: 'clin', w: 2.4, kesik: true });
        Object.keys(G).forEach((k) => { const g = G[k], on = k === p.o, c = k === 's' ? 'basic' : 'clin'; s += S.cizgi([[X(g.x), Y(g.y - g.e)], [X(g.x), Y(g.y + g.e)]], { renk: c, w: 2.4 }) + [-1, 1].map((z) => S.cizgi([[X(g.x) - 6, Y(g.y + z * g.e)], [X(g.x) + 6, Y(g.y + z * g.e)]], { renk: c, w: 2.4 })).join('') + (on ? S.daire(X(g.x), Y(g.y), 13, { dolgu: 'accent-soft', renk: 'accent', w: 2 }) : '') + S.daire(X(g.x), Y(g.y), 6.5, { dolgu: c, renk: 'paper', w: 2 }) + S.t(X(g.x) + (k === 'u' ? 6 : 12), Y(g.y) + (k === 'u' ? -20 : 24), `${g.y} ± ${g.e}`, { c: 'b', a: k === 'u' ? 'end' : undefined }); });
        /* göz küresi ve duvar gerilimi */
        const ex = S.dar ? 130 : 478, ey = S.dar ? 396 : 150, k = S.dar ? 0.86 : 0.98;
        s += grp(`translate(${ex} ${ey}) scale(${k})`, goz(S, t, {}));
        const L = 5 + q.y * 0.62, c = p.o === 's' ? 'basic' : p.o === 'b' ? 'warn' : 'crit';
        [-100, -62, -26, 26, 62, 100].forEach((a) => { const u = pol(50 * k - L, a), w = pol(50 * k, a); s += S.ok([[ex + u[0], ey + u[1]], [ex + w[0], ey + w[1]]], { renk: c, w: 2 + q.y / 20 }); });
        s += S.dar ? S.t(290, 344, `PIO ${q.y} ± ${q.e}`, { a: 'middle', c: 'b', renk: c }) + S.t(290, 362, 'mmHg', { a: 'middle', c: 'b', renk: c }) : S.t(ex, 268, `PIO ${q.y} ± ${q.e} mmHg`, { a: 'middle', c: 'b', renk: c }) + S.t(ex, 290, 'flechas: presión en pared ocular', { a: 'middle', c: 'm' });
        return s;
      },
      metin: (p) => `<b>${G[p.o].ad}: ${G[p.o].y} ± ${G[p.o].e} mmHg.</b> Ninguno de los 20 pacientes presentó pérdida visual. ${p.o === 'u' ? 'El mayor aumento fue cerca del despertar; la anestesia superficial pudo contribuir. ' : ''}${K8(1149)}` }); };

  /* ---------- 10) otoregülasyon ---------- */
  VIZ.kl32c_otoreg = (el) => {
    const O = { kedi: { max: 220, ad: 'Presión arterial media (mmHg)', a: [0, 40, 80, 120, 160, 200], d: 100, son: 220 }, insan: { max: 90, ad: 'Presión de perfusión ocular (mmHg)', a: [0, 22, 40, 56, 80], d: 65, son: 80 }, yok: { max: 90, ad: 'Presión de perfusión ocular (mmHg)', a: [0, 20, 40, 60, 80], d: 65, son: 80 } };
    const akim = (d, x) => (d === 'kedi' ? Math.min(1, x / 40) : d === 'insan' ? Math.min(1, x / 22) : x / 80);
    const don = SEKIL.sahne(el, { vb: [640, 350], vbDar: [360, 500], hareket: true, baslik: 'Autorregulación del flujo sanguíneo del nervio óptico',
      secenek: { id: 'd', ad: 'Medición', liste: [{ d: 'insan', ad: 'Humano' }, { d: 'kedi', ad: 'Gato' }, { d: 'yok', ad: 'Sin autorregulación' }] },
      param: [{ id: 'b', ad: 'Presión', min: 5, max: 80, adim: 1, deger: 65, birim: 'mmHg' }],
      ciz: (S, t, p) => {
        const o = O[p.d], b = Math.min(p.b, o.son), x0 = 50, x1 = S.dar ? 344 : 410, y0 = 22, y1 = S.dar ? 246 : 290, X = (z) => x0 + z / o.max * (x1 - x0), Y = (z) => y1 - z / 1.35 * (y1 - y0), fl = akim(p.d, b), esik = p.d === 'kedi' ? 40 : 22;
        let s = p.d !== 'yok' ? dik(x0, y0, X(esik) - x0, y1 - y0, 0, 'var(--crit-soft)', '', 0, 'opacity:.8') : '';
        o.a.forEach((z) => { s += `<line x1="${n1(X(z))}" x2="${n1(X(z))}" y1="${y0}" y2="${y1}" class="sk-izgara"/>` + S.t(X(z), y1 + 19, String(z), { a: 'middle', c: 'm' }); });
        s += `<path d="M${x0} ${y0}V${y1}H${x1}" class="sk-eksen"/>` + S.t((x0 + x1) / 2, y1 + 40, o.ad, { a: 'middle' }) + S.t(16, (y0 + y1) / 2, 'Flujo sanguíneo (esquemático)', { a: 'middle', r: -90 });
        const C = (a, c, ek) => S.cizgi([[X(a), Y(akim(p.d, a))], [X(c), Y(akim(p.d, c))]], Object.assign({ renk: 'accent', w: 4 }, ek));
        if (p.d === 'kedi') s += C(0, 40, { kesik: true, renk: 'muted', w: 2.6 }) + C(40, 200) + C(200, 220, { kesik: true }) + S.t(X(120), Y(1) - 14, 'flujo constante: 40 – &gt;200', { a: 'middle', c: 'b' });
        if (p.d === 'insan') s += C(0, 22, { kesik: true, renk: 'muted', w: 2.6 }) + C(22, 56, { kesik: true, w: 3.4 }) + C(56, 80) + S.t(X(68), Y(1) - 14, '56–80', { a: 'middle', c: 'b' }) + S.t(X(39), Y(1) + 24, ['PIO elevada', 'otro estudio'], { a: 'middle', c: 'm' });
        if (p.d === 'yok') s += C(0, 80, { renk: 'crit' }) + S.t(X(3), Y(1.18), ['El flujo disminuye', 'con la presión'], { c: 'b', renk: 'crit' }) + S.t(X(3), Y(1.18) + 36, '2 de 10 voluntarios');
        else s += S.t(X(esik) + 8, y1 - 12, 'pendiente (esq.)', { c: 'm' });
        s += S.cizgi([[X(b), Y(fl)], [X(b), y1]], { renk: 'ink', w: 1.6, kesik: true }) + S.daire(X(b), Y(fl), 8, { dolgu: 'accent', renk: 'paper', w: 2.5 });
        /* damar: enine kesit + akan boru */
        const oran = p.d === 'kedi' ? sinir01((b - 40) / 160) : sinir01((b - 22) / 58), lum = p.d === 'yok' ? 20 : ara(31, 13, oran), cx = S.dar ? 70 : 528, cy = S.dar ? 398 : 92, dR = lum + (p.d === 'yok' ? 9 : ara(6, 15, oran));
        s += elp(cx, cy, dR + 4, dR + 4, v('dur'), v('dur-k'), 1.2) + elp(cx, cy, dR, dR, v('kor'), v('kor-k'), 1.4);
        for (let i = 0; i < 12; i++) { const q = pol((lum + dR) / 2, i * 30); s += `<ellipse cx="${n1(cx + q[0])}" cy="${n1(cy + q[1])}" rx="${n1((dR - lum) * 0.32 + 1.5)}" ry="2" transform="rotate(${i * 30 + 90} ${n1(cx + q[0])} ${n1(cy + q[1])})" style="fill:${v('hc')}"/>`; }
        s += elp(cx, cy, lum, lum, v('art'), v('art-k'), 2);
        for (let i = 0; i < 7; i++) { const q = pol(lum * 0.58 * (i ? 1 : 0), i * 60 + t * 12 * fl); s += elp(cx + q[0], cy + q[1], Math.max(2.6, lum * 0.17), Math.max(2, lum * 0.12), v('sol'), v('art-k'), 0.8, 'opacity:.85'); }
        const bx0 = S.dar ? 140 : 434, bx1 = S.dar ? 346 : 624, by = S.dar ? 392 : 212, bp = [[bx0, by], [(bx0 + bx1) / 2, by - 6], [bx1, by]];
        s += yol(`M${bx0} ${by}Q${(bx0 + bx1) / 2} ${by - 12} ${bx1} ${by}`, 'none', v('kor-k'), 2 * dR * 0.8 + 3, 'stroke-linecap:butt') + yol(`M${bx0} ${by}Q${(bx0 + bx1) / 2} ${by - 12} ${bx1} ${by}`, 'none', v('kor'), 2 * dR * 0.8, 'stroke-linecap:butt') + yol(`M${bx0} ${by}Q${(bx0 + bx1) / 2} ${by - 12} ${bx1} ${by}`, 'none', v('art'), 2 * lum * 0.8, 'stroke-linecap:butt');
        const nn = Math.max(2, Math.round(9 * fl)); s += S.akis(bp, t, { n: nn, hiz: 0.22, r: 3.6, renk: 'paper' });
        s += S.t(S.dar ? 180 : 529, S.dar ? 466 : 278, p.d === 'yok' ? 'el calibre vascular no se adapta' : oran <= 0 ? 'vaso ancho (esquema)' : oran < 0.5 ? 'vaso dilatado' : 'vaso estrecho', { a: 'middle', c: 'b' }) + S.t(S.dar ? 180 : 529, S.dar ? 486 : 298, `flujo: ${fl >= 0.995 ? 'conservado' : 'reducido'}`, { a: 'middle', renk: fl >= 0.995 ? 'ok' : 'crit', c: 'b' });
        return s;
      },
      metin: (p) => ({
        kedi: `<b>Gato.</b> Con una presión arterial media de 40 mmHg hasta más de 200 mmHg, el flujo prelaminar, laminar y postlaminar permaneció constante. ${K8(1146)}`,
        insan: `<b>Humano.</b> En 13 voluntarios, el flujo del disco es constante entre 56 y 80 mmHg; en otro estudio con PIO muy elevada se conservó hasta 22 mmHg. ${K8(1146)}`,
        yok: `<b>Sin autorregulación.</b> En dos de 10 voluntarios jóvenes sanos no había autorregulación; en una persona así, una caída de la presión también puede reducir el flujo. La línea es esquemática. ${K8('1146, 1148')}`
      }[p.d]) + ` El diámetro del vaso es esquemático. El flujo retrolaminar aún no puede medirse en humanos. ${K8(1150)}` });
    const ayar = (d) => { const i = el.querySelector('input[type="range"]'); if (!i) return; i.max = O[d].son; i.value = O[d].d; i.dispatchEvent(new Event('input', { bubbles: true })); };
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (b) ayar(b.dataset.s); });
    return don;
  };

  /* ---------- 11) uyanınca görme kaybı: algoritma ---------- */
  VIZ.kl32c_uyanma = (el) => {
    const ciz = (S, ad) => {
      const D = S.dar, cx = D ? 97 : 168, dw = D ? 190 : 276, bx = D ? 228 : 372, bw = D ? 131 : 262, Y = [26, 108, 190, 278, 378, 482, 582], dh = D ? 84 : 76;
      const kutu = (x, y, w, h, yz, st, aktif) => S.kutu(x, y - h / 2, w, h, { yazi: yz, renk: aktif ? st : 'line', dolgu: aktif ? st + '-soft' : 'paper', w: aktif ? 3 : 1.6, yc: aktif ? 'b' : '', r: 10 });
      const kar = (y, yz, aktif) => yol(`M${cx} ${y - dh / 2}L${cx + dw / 2} ${y}L${cx} ${y + dh / 2}L${cx - dw / 2} ${y}Z`, aktif ? 'var(--accent-soft)' : 'var(--paper)', aktif ? 'var(--accent)' : 'var(--muted)', aktif ? 3 : 1.6) + S.t(cx, y + 5 - (yz.length - 1) * 8.5, yz, { a: 'middle', c: aktif ? 'b' : '' });
      const asagi = (y1, y2, yz, a) => S.ok([[cx, y1], [cx, y2]], { renk: a ? 'accent' : 'muted', w: a ? 3.4 : 1.8 }) + (yz ? S.t(cx + 10, (y1 + y2) / 2 + 4, yz, { c: a ? 'b' : 'm' }) : '');
      const saga = (y, yz, a) => S.ok([[cx + dw / 2, y], [bx - 2, y]], { renk: a ? 'accent' : 'muted', w: a ? 3.4 : 1.8 }) + S.t((cx + dw / 2 + bx) / 2, y - 9, yz, { a: 'middle', c: a ? 'b' : 'm' });
      let s = '';
      /* oklar */
      s += asagi(Y[0] + 20, Y[1] - dh / 2 - 2, '', ad >= 0) + asagi(Y[1] + dh / 2, Y[2] - 20, 'sí', ad >= 1) + asagi(Y[2] + 18, Y[3] - dh / 2 - 2, '', ad >= 2) + asagi(Y[3] + dh / 2, Y[4] - dh / 2 - 2, 'no', ad >= 3) + asagi(Y[4] + dh / 2, Y[5] - dh / 2 - 2, 'no', ad >= 4) + asagi(Y[5] + dh / 2, Y[6] - dh / 2 - 2, 'no', ad >= 5);
      s += saga(Y[1], 'no', ad === 0) + saga(Y[3], 'sí', ad === 2) + saga(Y[4], 'sí', ad === 3) + saga(Y[5], 'sí', ad === 4) + saga(Y[6], 'sí', ad === 5) + asagi(Y[6] + dh / 2, Y[6] + dh / 2 + 30, 'no', ad === 5);
      /* düğümler */
      s += kutu(cx - dw / 2 + 4, Y[0], dw - 8, 40, D ? ['Paciente de riesgo despierto'] : ['Paciente de alto riesgo despierto'], 'accent', ad === 0);
      s += kar(Y[1], ['¿Sospecha de', 'pérdida visual?'], ad === 0) + kutu(cx - dw / 2 + 4, Y[2], dw - 8, 40, D ? ['Consulta oftálmica urgente'] : ['Consulta urgente a oftalmología'], 'crit', ad === 1);
      s += kar(Y[3], ['¿Síndrome', 'compartimental?'], ad === 2) + kar(Y[4], ['¿Hallazgos', 'de OAR?'], ad === 3) + kar(Y[5], ['¿Reflejo pupilar y', 'fondo normales?'], ad === 4) + kar(Y[6], ['¿NOI', 'probable?'], ad === 5);
      s += kutu(bx, Y[1], bw, 36, 'Seguimiento', 'ok', ad === 0) + kutu(bx, Y[3], bw, 62, D ? ['Descompresión', 'urgente', '(cantotomía)'] : ['Descompresión urgente', '(cantotomía lateral)'], 'crit', ad === 2);
      s += kutu(bx, Y[4], bw, D ? 102 : 84, ['Sospecha de OAR', 'Búsqueda urgente', 'de la causa'], 'clin', ad === 3);
      s += kutu(bx, Y[5], bw, 50, ['Causa cortical', 'probable'], 'basic', ad === 4) + kutu(bx, Y[6], bw, 60, D ? ['¿Hipotensión?', '¿Anemia?'] : ['Valorar hipotensión', 'marcada o anemia'], 'warn', ad === 5);
      s += kutu(cx - dw / 2 + 4, Y[6] + dh / 2 + 54, D ? 346 : 602, 44, 'Buscar otras causas', 'warn', ad === 5);
      /* göz ve ışık kalemi */
      const ix = D ? 288 : 500, iy = 52; s += iris(ix, iy, 22, ad === 4 ? 6 : 13) + grp(`rotate(58 ${ix} ${iy})`, fener(ix, iy - 25, 14));
      return s;
    };
    const A = [
      ['Valorar', `En el paciente de alto riesgo, valore la visión en cuanto despierte. ${K8(1151)}`],
      ['Interconsulta', `Si sospecha pérdida visual, solicite una interconsulta urgente a oftalmología. ${K8(1151)}`],
      ['Síndrome compartimental', `La hemorragia o el enfisema orbitario pueden causar un síndrome compartimental ${K8(1143)}. Está indicada la descompresión urgente (cantotomía lateral) ${K8(1150)}.`],
      ['OAR', `Una retina pálida y una mácula rojo cereza sugieren OACR. La ausencia de este signo no la descarta. El blanqueamiento regional sugiere OARR. ${K8(1142)}. La trombólisis está contraindicada tras algunas operaciones ${K8(1144)}.`],
      ['Cortical', `Una pérdida visual con reflejo luminoso y fondo de ojo normales sugiere ceguera cortical. En la NOIP el disco también es normal, pero la respuesta pupilar está alterada. ${K8(1142)}`],
      ['NOI', `Si la respuesta pupilar está alterada, un disco edematoso sugiere NOIA y un disco inicialmente normal sugiere NOIP. ${K8(1142)} No existe tratamiento probado de la NOI. Si la NOI coincide con hipotensión marcada o anemia, puede ser apropiado corregirlas ${K8(1150)}. Los antiagregantes, los esteroides y los fármacos para reducir la PIO no tienen papel en el tratamiento ${K8(1151)}.`]
    ];
    return SEKIL.adim(el, { vb: [640, 704], vbDar: [360, 708], oto: false, baslik: 'Algoritmo ante pérdida visual al despertar', adimlar: A.map((a, i) => ({ ad: a[0], metin: a[1], ciz: (S) => ciz(S, i) })) });
  };

  /* ---------- 12) vitreus gazı ---------- */
  VIZ.kl32c_gaz = (el) => { const G = { o2: { v: 1.35, et: '+35%', ad: 'O₂' }, hava: { v: 1.5, et: '+50%', ad: 'Aire' }, n2o: { v: 3, et: '&gt;3 veces', ad: 'N₂O + O₂' } };
    return SEKIL.sahne(el, { vb: [640, 380], vbDar: [360, 560], hareket: true, sure: 9, baslik: 'Burbuja de gas intraocular según el gas inhalado',
      secenek: { id: 'g', ad: 'Gas inhalado', liste: [{ d: 'o2', ad: 'O₂' }, { d: 'hava', ad: 'Aire' }, { d: 'n2o', ad: 'N₂O + O₂' }] },
      ciz: (S, t, p) => {
        const q = G[p.g], u = sinir01((t - 0.6) / 4), hac = ara(1, q.v, u), r0 = 24, r = r0 * Math.cbrt(hac), n2o = p.g === 'n2o', tik = n2o && u > 0.75;
        const ex = S.dar ? 150 : 140, ey = S.dar ? 134 : 142, k = S.dar ? 1.15 : 1.3, kab = (rr) => -61 + rr;
        const ic = `<defs><radialGradient id="kl32c-gz" cx=".35" cy=".3" r=".8"><stop offset="0" style="stop-color:var(--paper)"/><stop offset=".6" style="stop-color:${v('gaz')};stop-opacity:.9"/><stop offset="1" style="stop-color:${v('gaz-k')};stop-opacity:.75"/></radialGradient></defs>` + elp(2, kab(r), r, r, 'url(#kl32c-gz)', v('gaz-k'), 1.8) + elp(2, kab(r0), r0, r0, 'none', 'var(--ink)', 1.3, 'stroke-dasharray:3 3') + elp(2 - r * 0.35, kab(r) - r * 0.35, r * 0.2, r * 0.12, '#fff', '', 0, 'opacity:.85');
        let s = grp(`translate(${ex} ${ey}) scale(${k})`, goz(S, t, { retAk: !tik, bas: n2o ? u * 0.8 : 0, ic }));
        if (n2o && u > 0.3) { [-28, 28, 70, 112].forEach((a) => { const a1 = pol(34 * k, a), a2 = pol((34 + 18 * u) * k, a); s += S.ok([[ex + a1[0], ey + 8 + a1[1]], [ex + a2[0], ey + 8 + a2[1]]], { renk: 'crit', w: 3 }); }); s += rozet(S, S.dar ? 306 : 296, S.dar ? 44 : 44, 'PIO ↑', { dolgu: 'crit-soft', renk: 'crit', w: 62 }); }
        s += S.t(ex, ey + 92 * k + 18, tik ? 'puede cesar el flujo retiniano' : 'el flujo retiniano continúa', { a: 'middle', c: 'b', renk: tik ? 'crit' : 'ok' });
        /* hacim karşılaştırması */
        const hx = S.dar ? 12 : 382, hw = S.dar ? 336 : 244, hy = S.dar ? 290 : 40, rh = S.dar ? 33 : 44, bw = hw - 130;
        s += S.t(hx, hy, 'Volumen de la burbuja de SF₆', { c: 'b' });
        [['Inicio', 1, '1', ''], ['O₂', 1.35, '+35%', 'o2'], ['Aire', 1.5, '+50%', 'hava'], ['N₂O + O₂', 3, '&gt;3 veces', 'n2o']].forEach((z, i) => { const y = hy + 12 + i * rh, on = z[3] === p.g, w = bw * z[1] / 3, c = z[3] === 'n2o' ? 'crit' : on ? 'accent' : 'muted', gw = on ? bw * hac / 3 : w;
          s += S.t(hx, y + 20, z[0], { c: on ? 'b' : '' }) + `<g style="opacity:${on || !i ? 1 : 0.5}">` + dik(hx + 72, y + 5, gw, rh - 14, 5, SEKIL.renk(c), '', 0) + '</g>' + (z[3] === 'n2o' ? yol(`M${n1(hx + 72 + gw)} ${y + 5}l7 ${n1((rh - 14) / 4)}l-7 ${n1((rh - 14) / 4)}l7 ${n1((rh - 14) / 4)}l-7 ${n1((rh - 14) / 4)}Z`, SEKIL.renk(c), '', 0, `opacity:${on ? 1 : 0.5}`) : '') + S.t(hx + 72 + Math.max(gw, w) + 11, y + 20, z[2], { c: 'b', renk: z[3] === 'n2o' ? 'crit' : undefined }); });
        s += S.cizgi([[hx + 72 + bw / 3, hy + 10], [hx + 72 + bw / 3, hy + 12 + rh * 4]], { renk: 'ink', w: 1.2, kesik: true });
        /* gün çizgisi */
        const tx = S.dar ? 16 : 40, tw = S.dar ? 324 : 560, ty = S.dar ? 508 : 334, X = (d) => tx + d / 45 * tw;
        s += dik(X(0), ty - 12, X(28) - X(0), 12, 3, 'var(--warn)', '', 0, 'opacity:.8') + S.t(X(0), ty - 20, S.dar ? 'C₃F₈ en el ojo: ≥28 días' : 'C₃F₈ dentro del ojo: al menos 28 días', { c: 'b' }) + dik(X(28), ty - 12, X(41) - X(28), 12, 3, 'var(--warn)', '', 0, 'opacity:.28');
        s += `<path d="M${tx} ${ty}H${tx + tw}" class="sk-eksen"/>`; [0, 14, 28, 41].forEach((d) => { s += S.cizgi([[X(d), ty], [X(d), ty + 5]], { w: 1.6 }) + S.t(X(d), ty + 21, String(d), { a: 'middle', c: d === 41 ? 'b' : 'm', renk: d === 41 ? 'crit' : undefined }); });
        s += S.cizgi([[X(41), ty], [X(41), ty - 22]], { renk: 'crit', w: 3 }) + S.daire(X(41), ty - 24, 6, { dolgu: 'crit', renk: 'paper', w: 2 }) + S.t(S.dar ? 356 : X(41) + 34, ty - (S.dar ? 56 : 38), S.dar ? 'Día 41: pérdida visual con N₂O' : 'Día 41: pérdida visual con N₂O', { a: 'end', c: 'b', renk: 'crit' }) + S.t(S.dar ? 180 : X(21), ty + 40, 'Días tras el taponamiento con gas', { a: 'middle' });
        return s;
      },
      metin: (p) => ({ o2: `<b>Respiración de O₂.</b> El volumen de la burbuja de SF₆ aumenta un 35%.`, hava: `<b>Respiración de aire.</b> El volumen de la burbuja de SF₆ aumenta un 50%.`, n2o: `<b>N₂O + O₂.</b> El volumen puede superar el triple del inicial. La burbuja crece, la PIO aumenta y puede ocluirse un vaso retiniano.` }[p.g]) + ` El círculo discontinuo indica el volumen inicial. El dibujo de N₂O se limita al triple; el momento de la oclusión es esquemático. ${K8(1151)}` }); };
})();
