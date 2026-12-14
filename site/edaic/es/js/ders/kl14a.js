(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = {a:'middle'}, midK = {a:'middle', c:'k'}, midB = {a:'middle', c:'k b'};
  const P = (S, d, st, fi = 'none', w = 2, op = 1, dash = '') =>
    `<path d="${d}" style="fill:${S.renk(fi)};stroke:${S.renk(st)};stroke-width:${w};opacity:${op};stroke-linejoin:round;stroke-linecap:round${dash ? ';stroke-dasharray:' + dash : ''}"/>`;
  const EL = (S, cx, cy, rx, ry, st, fi, w = 2, op = 1) =>
    `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(Math.max(rx, 0))}" ry="${S.f(Math.max(ry, 0))}" style="fill:${S.renk(fi)};stroke:${S.renk(st)};stroke-width:${w};opacity:${op}"/>`;
  const G = (x, y, c, sc = 1) => `<g transform="translate(${x} ${y})${sc !== 1 ? ' scale(' + sc + ')' : ''}">${c}</g>`;
  const hex = (S, x, y, r, renk) => P(S, 'M' + [0, 1, 2, 3, 4, 5].map(i => {
    const a = Math.PI / 3 * i + Math.PI / 6; return S.f(x + r * Math.cos(a)) + ' ' + S.f(y + r * Math.sin(a));
  }).join('L') + 'Z', renk, renk + '-soft', 1.6);
  const tr = v => document.documentElement.lang === 'tr' ? String(v).replace('.', ',') : String(v);

  /* 1) İnsülinin hedef hücredeki etkisi (K7 Tablo 35–1) */
  VIZ.kl14a_doku = el => SEKIL.sahne(el, {
    baslik:'Acción de la insulina en el hígado, el músculo y el adipocito', vb:[640,372], vbDar:[360,462], hareket:true,
    secenek:{id:'d', ad:'Tejido diana', liste:KL14A_YOLLAR.doku.map(([ad], i) => ({d:String(i), ad}))},
    param:[{id:'ins', ad:'Acción de la insulina', min:0, max:100, adim:10, deger:80, birim:'%'}],
    ciz:(S, t, p) => {
      const k = +p.d, u = p.ins / 100, v = 1 - u, W = S.w, dar = S.dar;
      const x0 = dar ? 20 : 116, x1 = dar ? 340 : 524, y0 = dar ? 122 : 120, y1 = dar ? 334 : 294;
      const cx = (x0 + x1) / 2, ym = (y0 + y1) / 2, gw = x1 - x0, gh = y1 - y0, ct = 34, cb = 78, cm = 56;
      const at = f => x0 + gw * f;
      const zar = x => k === 2 ? ym - gh / 2 * Math.sqrt(Math.max(0, 1 - ((x - cx) / (gw / 2)) ** 2)) : y0;
      const kanal = (x, renk) => S.kutu(x - 15, zar(x) - 10, 10, 28, {r:5, renk, dolgu:'paper'}) + S.kutu(x + 5, zar(x) - 10, 10, 28, {r:5, renk, dolgu:'paper'});
      const rozetGlikojen = (x, y, m) => { let z = ''; for (let j = 0; j < m; j++) { const a = j * 2.4, d = 5.2 * Math.sqrt(j); z += S.daire(x + d * Math.cos(a), y + d * Math.sin(a), 4.3, {renk:'paper', dolgu:'basic', w:1}); } return z; };
      // kapiller
      let s = P(S, `M6 ${ct} C${W * .3} ${ct - 7} ${W * .6} ${ct + 7} ${W - 6} ${ct} L${W - 6} ${cb} C${W * .6} ${cb + 7} ${W * .3} ${cb - 7} 6 ${cb}Z`, 'crit', 'crit-soft', 2.5);
      s += S.t(8, ct - 12, 'Sangre capilar', {c:'k b'});
      s += S.akis([ [8, cm - 9], [W - 8, cm - 9] ], t, {renk:'warn', n:7, r:4, hiz:.07});
      if (u > 0) s += S.akis([ [8, cm + 10], [W - 8, cm + 10] ], t, {renk:'clin', n:1 + Math.round(3 * u), r:3.4, hiz:.1});
      // hücre gövdesi
      if (k === 0) s += P(S, `M${x0 + 36} ${y0} H${x1 - 36} L${x1} ${ym} L${x1 - 36} ${y1} H${x0 + 36} L${x0} ${ym}Z`, 'basic', 'basic-soft', 3) + EL(S, at(.17), ym + 30, 24, 19, 'basic', 'paper', 2);
      else if (k === 1) {
        s += P(S, `M${x0 + 44} ${y0} H${x1 - 44} Q${x1} ${y0} ${x1} ${ym} Q${x1} ${y1} ${x1 - 44} ${y1} H${x0 + 44} Q${x0} ${y1} ${x0} ${ym} Q${x0} ${y0} ${x0 + 44} ${y0}Z`, 'basic', 'basic-soft', 3);
        for (let x = x0 + 28; x < x1 - 24; x += 14) s += P(S, `M${x} ${y0 + 8} V${y1 - 8}`, 'basic', 'none', 1.2, .2);
        s += EL(S, at(.22), y1 - 13, 26, 7, 'basic', 'paper', 1.6) + EL(S, at(.68), y1 - 13, 26, 7, 'basic', 'paper', 1.6);
      } else {
        s += EL(S, cx, ym, gw / 2, gh / 2, 'basic', 'basic-soft', 3) + EL(S, x0 + 20, ym, 9, 30, 'basic', 'paper', 1.6);
        s += EL(S, cx + 16, ym + 6, gw / 2 * (.36 + .36 * u), gh / 2 * (.4 + .34 * u), 'warn', 'warn-soft', 2);
        s += S.t(cx + 16, ym + 12, 'Triglicérido', midB);
      }
      // reseptör ve sinyal
      const rx = at(.2), ry = zar(rx), tx = at(.42), ty = zar(tx), kx = at(k === 2 ? .6 : .64);
      s += P(S, `M${rx} ${ry + 14} V${ry - 6} M${rx} ${ry - 6} L${rx - 9} ${ry - 21} M${rx} ${ry - 6} L${rx + 9} ${ry - 21}`, 'accent', 'none', 4);
      if (u > 0) {
        s += hex(S, rx, ry - 27, 6.5, 'clin') + S.akis([ [rx, cb], [rx, ry - 30] ], t, {renk:'clin', n:1, r:3, hiz:.5});
        s += P(S, `M${rx} ${ry + 16} Q${(rx + tx) / 2} ${ym + 14} ${tx} ${ty + 20}`, 'accent', 'none', 2, .3 + .7 * u, '4 4');
      }
      s += S.t(rx - 14, ry - 12, 'Receptor', {a:'end', c:'k'});
      s += kanal(tx, 'basic') + S.t(tx + 20, ty - 12, dar || k ? 'Transportador' : 'Transportador de glucosa', {c:'k'});
      if (k > 0) s += kanal(kx, 'accent') + S.t(kx + 14, zar(kx) + 44, 'K⁺', {c:'b', renk:'accent'});
      // ürünler ve katabolik çıkış
      const gx = k === 2 ? cx + 30 : at(.48), gy = k === 2 ? ym + 6 : ym + 18;
      let ox = at(k === 1 ? .88 : .86), cikis = '';
      if (k === 0) {
        s += rozetGlikojen(gx, gy, 4 + Math.round(15 * u)) + S.t(gx, gy + 42, 'Glucógeno', midK);
        for (let j = 0; j < 1 + Math.round(4 * u); j++) s += EL(S, at(.66) + (j % 3) * 16, ym + 4 + Math.floor(j / 3) * 16, 6, 6, 'warn', 'warn-soft', 1.5);
        s += S.t(at(.7), ym + 48, 'TG · VLDL', midK);
        cikis = S.akis([ [at(.8), ym + 6], [ox, y0 + 8], [ox, cb - 4] ], t, {renk:'warn', n:Math.round(3 * v), r:4, hiz:.25})
          + S.akis([ [at(.8), ym + 10], [ox, y0 + 8], [ox, cb - 4] ], t, {renk:'crit', n:Math.round(2 * v), r:3.6, hiz:.18});
      } else if (k === 1) {
        s += rozetGlikojen(gx, gy, 3 + Math.round(12 * u)) + S.t(gx, gy + 40, 'Glucógeno', midK);
        const m = 3 + Math.round(9 * u), st = gw * .24 / 11, zx = at(.6), zy = ym + 18;
        let zincir = `M${zx} ${zy}`;
        for (let j = 1; j < m; j++) zincir += ` L${S.f(zx + j * st)} ${S.f(zy + 6 * Math.sin(j * 1.3))}`;
        s += P(S, zincir, 'ok', 'none', 2);
        for (let j = 0; j < m; j++) s += S.daire(zx + j * st, zy + 6 * Math.sin(j * 1.3), 4.4, {renk:'ok', dolgu:'ok-soft', w:1.4});
        s += S.t(at(.72), zy + 32, 'Proteína', midK);
        s += kanal(at(.77), 'ok');
        if (u > 0) s += S.akis([ [at(.77), cb + 3], [at(.77), y0 + 22], [zx + (m - 1) * st, zy] ], t, {renk:'ok', n:1 + Math.round(2 * u), r:3.6, hiz:.3});
        cikis = S.akis([ [at(.8), zy], [ox, y0 + 8], [ox, cb - 4] ], t, {renk:'ok', n:Math.round(3 * v), r:3.6, hiz:.22});
      } else {
        const lx = at(.74);
        s += EL(S, lx - 28, cm + 2, 11, 11, 'warn', 'warn-soft', 1.6) + P(S, `M${lx} ${cb} L${lx - 7} ${cb - 10} M${lx} ${cb} L${lx + 7} ${cb - 10}`, 'ok', 'none', 3);
        s += S.t(lx + 10, cb + 18, 'LPL', {c:'k b'});
        if (u > 0) s += S.akis([ [lx, cb + 2], [lx, zar(lx) + 6], [cx + 46, ym + 2] ], t, {renk:'ok', n:1 + Math.round(3 * u), r:3.6, hiz:.25});
        ox = at(.88);
        cikis = S.akis([ [cx + 64, ym + 4], [ox, zar(ox) + 6], [ox, cb - 4] ], t, {renk:'ok', n:Math.round(3 * v), r:3.6, hiz:.22});
      }
      if (u > 0) s += S.akis([ [tx, cb + 3], [tx, ty + 22], [gx, gy] ], t, {renk:'warn', n:1 + Math.round(4 * u), r:4, hiz:.18 + .3 * u});
      if (k > 0 && u > 0) s += S.akis([ [kx, cb + 3], [kx, zar(kx) + 30] ], t, {renk:'accent', n:1 + Math.round(2 * u), r:3.2, hiz:.35});
      s += cikis;
      if (u >= .5) s += P(S, `M${ox - 12} ${zar(ox) - 8} H${ox + 12}`, 'crit', 'none', 4);
      // durum ve lejant
      const durum = [['Se acumulan glucógeno y triglicéridos', 'Glucosa y cetonas pasan a la sangre'], ['Aumenta la síntesis de glucógeno y proteínas', 'Se degrada la proteína y salen aminoácidos'], ['Se almacenan triglicéridos', 'Lipólisis: salen ácidos grasos a la sangre']][k];
      const bas = u >= .5 ? 'Efecto anabólico' : 'Catabolismo', son = u >= .5 ? durum[0] : durum[1];
      s += S.t(cx, y1 + 30, dar ? [bas + ':', son] : bas + ': ' + son, {a:'middle', c:'b', renk:u >= .5 ? 'ok' : 'crit'});
      const lej = [['warn', 'Glucosa'], ['clin', 'Insulina']].concat(k ? [['accent', 'K⁺'], ['ok', k === 1 ? 'Aminoácido' : 'Ácido graso']] : [['crit', 'Cetona']]);
      lej.forEach(([r, ad], j) => {
        const lx = dar ? 40 + (j % 2) * 160 : (W - lej.length * 130) / 2 + j * 130 + 14, ly = dar ? y1 + 84 + Math.floor(j / 2) * 26 : y1 + 60;
        s += S.daire(lx, ly - 5, 5.5, {renk:'paper', dolgu:r, w:1.2}) + S.t(lx + 12, ly, ad, {c:'k'});
      });
      return s;
    },
    metin:p => KL14A_YOLLAR.doku[+p.d][4] + (p.ins < 30 ? ' En la deficiencia de insulina hay catabolismo, balance nitrogenado negativo y pérdida de peso. [[K7 s. 1406]]' : (+p.d ? ' La insulina facilita la entrada de potasio, junto con la glucosa, en las células musculares y adiposas. [[K7 s. 1405]]' : ''))
  });

  /* 2) Üç akut tablonun mekanizması */
  VIZ.kl14a_kriz = el => SEKIL.sahne(el, {
    baslik:'Cetoacidosis, coma hiperosmolar e hipoglucemia', vb:[640,372], vbDar:[360,476], hareket:true, sure:9,
    secenek:{id:'d', ad:'Cuadro agudo', liste:KL14A_YOLLAR.kriz.map(([ad], i) => ({d:String(i), ad}))},
    ciz:(S, t, p) => {
      const k = +p.d, dar = S.dar, W = S.w, ph = Math.min(1, t / 6);
      const A = dar ? [15, 10] : [20, 12], Gp = dar ? [15, 388] : [352, 26], B = dar ? [15, 216] : [20, 222], aw = dar ? 330 : 300, bw = dar ? 330 : 600;
      const vc = dar ? 170 : 178, hw = k === 1 ? 20 - 8 * ph : 20;
      const noron = (sc, op) => G(0, 0, P(S, 'M-24 -10 L-48 -30 L-62 -28 M-48 -30 L-52 -46 M-26 6 L-52 18 L-66 14 M-52 18 L-58 32 M-4 -26 L-10 -50 L-22 -58 M-10 -50 L2 -60 M2 22 L-4 44 L-16 50 M26 0 H110 M110 0 L124 -10 M110 0 L126 0 M110 0 L124 10', 'basic', 'none', 3, op)
        + P(S, 'M-26 -4 C-28 -24 -6 -32 10 -24 C28 -16 30 6 18 18 C6 30 -20 22 -26 -4Z', 'basic', 'basic-soft', 2.5, op)
        + EL(S, 0, -2, 9, 8, 'basic', 'paper', 1.6, op) + [46, 70, 94].map(x => EL(S, x, 0, 9, 5, 'basic', 'basic-soft', 1.4, op)).join(''), sc);
      let s = P(S, `M6 ${vc - hw} C${W * .35} ${vc - hw - 5} ${W * .65} ${vc - hw + 5} ${W - 6} ${vc - hw} L${W - 6} ${vc + hw} C${W * .65} ${vc + hw + 5} ${W * .35} ${vc + hw - 5} 6 ${vc + hw}Z`, 'crit', 'crit-soft', 2.5);
      s += S.t(W - 10, vc + hw + 17, 'Plasma', {a:'end', c:'k b'});
      const kan = (renk, n, y, hiz) => n > 0 ? S.akis([ [8, vc + y], [W - 8, vc + y] ], t, {renk, n, r:4, hiz}) : '';
      let a = '', b = '';
      if (k === 0) {
        s += kan('warn', 4, -7, .07) + kan('crit', 2 + Math.round(5 * ph), 7, .09);
        a += EL(S, 62, 66, 50, 40, 'basic', 'basic-soft', 2.5) + EL(S, 66, 68, 36, 27, 'warn', 'warn-soft', 1.6) + S.t(66, 73, 'Grasa', midB);
        a += P(S, `M${aw - 128} 66 L${aw - 108} 26 H${aw - 32} L${aw - 12} 66 L${aw - 32} 106 H${aw - 108}Z`, 'basic', 'basic-soft', 2.5) + S.t(aw - 70, 72, 'Hígado', midB);
        a += S.akis([ [112, 66], [aw - 128, 66] ], t, {renk:'ok', n:3, r:3.6, hiz:.4}) + S.t((112 + aw - 128) / 2, 52, 'Ácido graso', midK);
        a += S.rozet(aw / 2 + 10, 14, 'Acción de la insulina ↓', {renk:'crit', dolgu:'crit-soft'});
        s += S.akis([ [A[0] + aw - 70, A[1] + 106], [A[0] + aw - 70, vc - 4] ], t, {renk:'crit', n:3, r:4, hiz:.4});
        s += S.t(A[0] + aw - (dar ? 80 : 60), A[1] + 128, 'Cuerpos cetónicos', {a:dar ? 'end' : 'start', c:'k b', renk:'crit'});
        const x0 = 60, x1 = bw - 6, yb = 62, pts0 = [], pts1 = [], f = 1 + 1.3 * ph;
        for (let x = x0; x <= x1; x += 3) {
          pts0.push([x, yb - 16 * Math.sin(2 * Math.PI * ((x - x0) / 150 - t * .25))]);
          pts1.push([x, yb - (18 + 14 * ph) * Math.sin(2 * Math.PI * ((x - x0) * f / 150 - t * .25 * f))]);
        }
        b += P(S, `M${x0} 14 V110 H${x1}`, 'line', 'none', 1.5) + S.t(0, 24, dar ? ['Volumen', 'corriente'] : 'Respiración', {c:'k b'});
        b += S.cizgi(pts0, {renk:'muted', w:2, kesik:true}) + S.cizgi(pts1, {renk:'crit', w:3});
        b += S.t(x1, 132, dar ? 'Taquipnea: compensación' : 'Taquipnea: compensación respiratoria de la acidosis metabólica', {a:'end', c:'k b', renk:'crit'}) + S.t(x0, 132, '- - normal', {c:'k m'});
        s += gauge(6.9, 7.5, [6.9, 7.1, 7.3, 7.5], 7.1, 7.4 - .34 * ph, 'pH arterial', 'acidosis grave < 7,1', true);
      } else if (k === 1) {
        s += kan('warn', 6 + Math.round(4 * ph), -5, .06);
        const yol = [ [84, 50], [112, 30], [140, 28], [160, 46], [174, 70], [182, 100], [196, 108], [214, 104], [226, 70], [246, 40], [264, 36], [276, 60], [276, 112] ];
        const d = 'M84 50 C112 24 140 24 160 46 C176 64 172 104 196 108 C222 112 224 52 246 40 C262 32 276 44 276 60 L276 112';
        a += EL(S, 52, 58, 34, 30, 'basic', 'paper', 2.5) + [[44, 50], [58, 48], [62, 62], [48, 66], [54, 57]].map(([x, y]) => S.daire(x, y, 8, {renk:'crit', dolgu:'crit-soft', w:1.4})).join('');
        a += P(S, d, 'basic', 'none', 13) + P(S, d, 'paper', 'none', 8);
        a += S.akis(yol, t, {renk:'warn', n:3, r:3.4, hiz:.22}) + S.akis(yol, t, {renk:'accent', n:4 + Math.round(3 * ph), r:3.2, hiz:.3});
        a += P(S, 'M276 116 C270 124 270 130 276 134 C282 130 282 124 276 116Z', 'accent', 'accent-soft', 1.6);
        a += S.t(52, 108, 'Glomérulo', midK) + S.t(200, 130, 'Túbulo → orina', midK);
        a += S.rozet(dar ? 200 : 172, 12, 'Diuresis por glucosa', {renk:'accent'});
        s += S.akis([ [A[0] + 52, vc - hw], [A[0] + 52, A[1] + 90] ], t, {renk:'crit', n:2, r:3.6, hiz:.4});
        const nx = bw * (dar ? .5 : .62), sc = 1 - .3 * ph;
        b += G(nx, 58, noron(sc, 1));
        s += S.akis([ [B[0] + nx, B[1] + 58], [B[0] + nx, vc + hw - 2] ], t, {renk:'accent', n:3, r:3.4, hiz:.35});
        b += S.t(nx, 126, dar ? ['La neurona pierde agua:', 'alteración de la consciencia, convulsiones'] : 'La neurona pierde agua · alteración de la consciencia, convulsiones', midB);
        s += gauge(280, 400, [280, 320, 360, 400], 360, 290 + 85 * ph, 'Osmolaridad (mOsm/L)', 'con frecuencia > 360', false);
      } else {
        s += kan('warn', Math.max(1, Math.round(4 - 3 * ph)), -7, .06) + kan('clin', 5, 7, .09);
        const ang = (8 + 10 * ph) * Math.PI / 180, cx = aw / 2, L = 100, lx = cx - L * Math.cos(ang), ly = 42 + L * Math.sin(ang), rx = cx + L * Math.cos(ang), ry = 42 - L * Math.sin(ang);
        a += P(S, `M${cx} 46 L${cx - 22} 112 H${cx + 22}Z`, 'muted', 'paper', 2) + P(S, `M${lx} ${ly} L${rx} ${ry}`, 'ink', 'none', 4) + S.daire(cx, 42, 5, {dolgu:'ink', renk:'ink'});
        const kefe = (x, y) => P(S, `M${x} ${y} L${x - 30} ${y + 30} M${x} ${y} L${x + 30} ${y + 30} M${x - 36} ${y + 30} Q${x} ${y + 48} ${x + 36} ${y + 30}Z`, 'muted', 'paper', 2);
        a += kefe(lx, ly) + kefe(rx, ry);
        [[-18, 24], [0, 22], [18, 24], [-9, 12], [9, 12]].forEach(([dx, dy]) => { a += hex(S, lx + dx, ly + dy + 4, 7, 'clin'); });
        a += S.daire(rx - 8, ry + 26, 6, {renk:'paper', dolgu:'warn', w:1.2}) + S.daire(rx + 9, ry + 26, 6, {renk:'paper', dolgu:'warn', w:1.2});
        a += S.t(lx, ly + 62, 'Insulina', midB) + S.t(rx, Math.min(ry + 62, 120), dar ? 'Glúcidos' : 'Glúcidos · ejercicio', midB);
        b += P(S, 'M22 64 C20 40 50 36 60 52 C66 62 56 70 58 80 C60 92 70 100 60 112 C48 124 20 116 18 92Z', 'crit', 'crit-soft', 2) + P(S, 'M26 50 L40 28 L58 46 Q40 40 26 50Z', 'warn', 'warn-soft', 2);
        b += P(S, 'M96 76 C106 56 146 58 176 66 C196 70 206 76 202 84 C186 90 156 86 136 92 C116 98 94 92 96 76Z', 'warn', 'warn-soft', 2);
        b += S.ok([ [40, 22], [40, -14] ], {renk:'warn', kesik:true, w:2, soluk:true}) + S.ok([ [150, 56], [150, -14] ], {renk:'warn', kesik:true, w:2, soluk:true});
        b += S.t(48, 8, 'Adrenalina', {c:'k'}) + S.t(dar ? 142 : 158, 40, 'Glucagón', {a:dar ? 'end' : 'start', c:'k'}) + S.t(dar ? 6 : 40, 136, dar ? 'Respuesta insuficiente' : 'Respuesta contrarreguladora insuficiente', {c:'k b', renk:'crit'});
        const nx = bw * (dar ? .8 : .72), op = .45 + .55 * (1 - ph) * (0.5 + 0.5 * Math.cos(t * 3));
        b += G(nx, 62, noron(dar ? .78 : 1, op));
        s += S.akis([ [B[0] + nx, vc + hw], [B[0] + nx, B[1] + 50] ], t, {renk:'warn', n:1, r:4, hiz:.2});
        b += S.t(nx + (dar ? -20 : 20), dar ? 112 : 124, dar ? ['El cerebro depende', 'de la glucosa'] : 'El cerebro depende de la glucosa', midB);
        s += gauge(0, 200, [0, 50, 100, 150, 200], 50, 120 - 80 * ph, 'Glucosa plasmática (mg/dL)', 'significativa < 50', true);
      }
      return G(A[0], A[1], a) + s + G(B[0], B[1], b);
      function gauge(lo, hi, ticks, thr, val, ad, esik, altta) {
        const gx = Gp[0], gy = Gp[1], gw = dar ? 330 : 268, X = v => gx + gw * (v - lo) / (hi - lo);
        let g = S.t(gx, gy + 12, ad, {c:'k b'}) + S.t(gx + gw, gy + 12, esik, {a:'end', c:'k b', renk:'crit'});
        g += S.kutu(gx, gy + 30, gw, 14, {r:7, renk:'line', dolgu:'paper'});
        g += altta ? S.kutu(gx, gy + 30, X(thr) - gx, 14, {r:7, renk:'crit', dolgu:'crit-soft'}) : S.kutu(X(thr), gy + 30, gx + gw - X(thr), 14, {r:7, renk:'crit', dolgu:'crit-soft'});
        ticks.forEach(v => { g += S.t(X(v), gy + 64, tr(v), midK); });
        const xv = X(val);
        return g + P(S, `M${xv} ${gy + 29} l-7 -11 h14Z`, 'ink', 'ink', 1);
      }
    },
    metin:p => KL14A_YOLLAR.kriz[+p.d][4]
  });

  /* 3) Hiperglisemide ölçülen sodyum */
  VIZ.kl14a_sodyum = el => SEKIL.grafik(el, {
    baslik:'Descenso del sodio medido en la hiperglucemia', vb:[640,340], vbDar:[370,360],
    x:{min:0, max:600, ad:'Aumento de la glucosa plasmática (mg/dL)', adimlar:[0,100,200,300,400,500,600]},
    y:{min:115, max:145, ad:'Na⁺ medido (mEq/L)', adimlar:[115,125,135,145]},
    param:[{id:'artis', ad:'Aumento de glucosa', min:0, max:600, adim:10, deger:300, birim:'mg/dL'},
      {id:'na', ad:'Na⁺ previo a la hiperglucemia', min:130, max:145, adim:1, deger:140, birim:'mEq/L'}],
    egriler:[{f:(x, p) => p.na - 1.6 * x / 100, ad:'−1,6 / 100 mg/dL', adYer:.86, renk:'clin'}],
    yatay:p => [{y:p.na, ad:'Na⁺ inicial', renk:'muted'}],
    ek:(S, p, X, Y) => {
      const d = 1.6 * p.artis / 100, x = X(p.artis);
      let s = d > .3 ? S.ok([ [x, Y(p.na)], [x, Y(p.na - d)] ], {renk:'crit', w:2.5}) + S.t(x + (p.artis > 450 ? -8 : 8), (Y(p.na) + Y(p.na - d)) / 2 + 5, '−' + tr(d.toFixed(1)), {a:p.artis > 450 ? 'end' : 'start', c:'b', renk:'crit'}) : '';
      for (let g = 100; g <= 600; g += 100) s += S.daire(X(g), Y(p.na - 1.6 * g / 100), 3, {renk:'clin', dolgu:'paper', w:1.4});
      return s;
    },
    noktalar:p => [{x:p.artis, y:p.na - 1.6 * p.artis / 100, renk:'clin'}],
    okuma:p => {
      const d = 1.6 * p.artis / 100;
      return 'Si la glucosa sube ' + p.artis + ' mg/dL, el sodio medido desciende unos <b>' + tr(d.toFixed(1)) + ' mEq/L</b>: ' + p.na + ' → ' + tr((p.na - d).toFixed(1)) + ' mEq/L. Es una hiponatremia facticia (espuria). [[K7 s. 1409]]';
    }
  });

  /* 4) DKA tedavisinde glukozun düşüş hızı */
  VIZ.kl14a_dka = el => SEKIL.grafik(el, {
    baslik:'Velocidad segura de descenso de la glucosa en la CAD', vb:[640,370], vbDar:[370,400],
    x:{min:0, max:10, ad:'Tras iniciar el tratamiento (horas)', adimlar:[0,2,4,6,8,10]},
    y:{min:0, max:1000, ad:'Glucosa plasmática (mg/dL)', adimlar:[0,250,500,750,1000]},
    secenek:{id:'yanit', ad:'Respuesta glucémica', liste:[{d:'n', ad:'Descenso esperado'}, {d:'d', ad:'Resistencia a la insulina'}]},
    param:[{id:'g0', ad:'Glucosa inicial', min:300, max:700, adim:10, deger:600, birim:'mg/dL'},
      {id:'kg', ad:'Peso', min:40, max:120, adim:5, deger:70, birim:'kg'}],
    egriler:[
      {f:(x, p) => { const y = p.g0 - 100 * x; return y >= 0 ? y : NaN; }, ad:'−100 mg/dL/h', adYer:.3, renk:'muted', kesik:true, w:2},
      {f:(x, p) => p.g0 * Math.pow(.9, x), ad:'−10%/h', adYer:.45, renk:'clin', w:3, goster:p => p.yanit === 'n'},
      {f:(x, p) => p.g0 * Math.pow(.9, x), renk:'muted', kesik:true, w:2, goster:p => p.yanit === 'd'},
      {f:(x, p) => p.g0 * Math.pow(.985, x), ad:'No desciende', adYer:.8, renk:'crit', w:3, goster:p => p.yanit === 'd'}
    ],
    yatay:() => [{y:250, ad:'250 mg/dL', renk:'warn'}],
    ek:(S, p, X, Y) => {
      const ts = Math.log(250 / p.g0) / Math.log(.9), dar = S.dar, w = X(10) - X(0);
      const bant = (x1, x2, y, renk, dolgu, yazi) => S.kutu(X(x1), y, X(x2) - X(x1), 18, {r:4, renk, dolgu}) + (yazi ? S.t(X(x1) + 6, y + 13.5, yazi, {c:'k b'}) : '');
      let s = bant(0, 1, Y(1000) + 4, 'clin', 'clin', '') + bant(1, 10, Y(1000) + 4, 'clin', 'clin-soft', dar ? 'NaCl al 0,9% 1–2 L → 200–500 mL/h' : 'NaCl al 0,9%: 1–2 L la primera hora y después 200–500 mL/h');
      s += bant(0, 10, Y(1000) + 26, 'accent', 'accent-soft', 'Insulina IV 0,1 U/kg/h = ' + tr((p.kg / 10).toFixed(1)) + ' U/h');
      if (p.yanit === 'n' && ts < 10) s += bant(ts, 10, Y(1000) + 48, 'warn', 'warn-soft', w * (10 - ts) / 10 > 70 ? '+ D5W' : '') + S.cizgi([ [X(ts), Y(1000) + 66], [X(ts), Y(250)] ], {renk:'warn', w:1.5, kesik:true});
      if (p.yanit === 'd') s += S.t(X(10) - 4, Y(p.g0 * Math.pow(.985, 10)) - 22, 'Acelerar la infusión', {a:'end', c:'k b', renk:'crit'});
      return s;
    },
    noktalar:p => { const ts = Math.log(250 / p.g0) / Math.log(.9); return p.yanit === 'n' && ts < 10 ? [{x:ts, y:250, renk:'warn'}] : []; },
    okuma:p => {
      const ts = Math.log(250 / p.g0) / Math.log(.9), doz = tr((p.kg / 10).toFixed(1));
      return (p.yanit === 'n'
        ? 'La glucosa se reduce como máximo un 10% (o 100 mg/dL) por hora: de ' + p.g0 + ' mg/dL a 250 mg/dL a este ritmo se tarda aproximadamente <b>' + tr(ts.toFixed(1)) + ' horas</b>. A 250 mg/dL, mientras continúa la insulina, se añade SG5%. [[K7 s. 1408–1409]]'
        : 'En la CAD puede haber resistencia a la insulina: si la glucosa no desciende, puede ser necesario aumentar la velocidad de infusión de insulina. [[K7 s. 1408]]')
        + ' ' + p.kg + ' kg: velocidad inicial 0,1 × ' + p.kg + ' = <b>' + doz + ' U/h</b>. Cuando la glucosa entra en la célula, entra también el potasio; ambos se miden con frecuencia. [[K7 s. 1408]]';
    }
  });

  /* 5) Preoperatif değerlendirme: otonom nöropati, gastroparezi, sert eklem */
  VIZ.kl14a_risk = el => SEKIL.sahne(el, {
    baslik:'Efecto de la diabetes sobre la circulación, el estómago y la vía aérea', vb:[640,350], vbDar:[360,470], hareket:true,
    secenek:{id:'d', ad:'Zona explorada', liste:KL14A_YOLLAR.risk.map(([ad], i) => ({d:String(i), ad}))},
    param:[{id:'u', ad:'Gravedad de la afectación', min:0, max:100, adim:10, deger:60, birim:'%'}],
    ciz:(S, t, p) => {
      const k = +p.d, u = p.u / 100, dar = S.dar, W = S.w;
      let s = '';
      if (k === 0) {
        // Kalp hızı değişkenliği: dakikada 6 derin soluk
        const x0 = dar ? 50 : 70, x1 = W - 18, y0 = 34, y1 = dar ? 170 : 150, A = 15 - 12 * u;
        const X = sn => x0 + (x1 - x0) * sn / 60, Yh = v => y1 - (v - 60) / 35 * (y1 - y0);
        const hr = sn => 78 + A / 2 * Math.sin(2 * Math.PI * sn / 10), pts = [];
        for (let sn = 0; sn <= 60; sn += .5) pts.push([X(sn), Yh(hr(sn))]);
        s += S.t(x0, 18, dar ? 'FC con respiración profunda' : 'FC con respiración profunda (6 resp/min)', {c:'k b'});
        s += P(S, `M${x0} ${y0} V${y1} H${x1}`, 'line', 'none', 1.5);
        [70, 80, 90].forEach(v => { s += S.t(x0 - 6, Yh(v) + 5, String(v), {a:'end', c:'k m'}); });
        [0, 30, 60].forEach(v => { s += S.t(X(v), y1 + 18, v + (v === 60 ? ' s' : ''), midK); });
        for (let j = 0; j < 6; j++) s += P(S, `M${X(j * 10)} ${y1 - 4} Q${X(j * 10 + 5)} ${y1 - 18} ${X(j * 10 + 10)} ${y1 - 4}`, 'muted', 'none', 1.4, .6, '3 3');
        s += S.cizgi([ [x0, Yh(78 + A / 2)], [x1, Yh(78 + A / 2)] ], {renk:'muted', w:1, kesik:true}) + S.cizgi([ [x0, Yh(78 - A / 2)], [x1, Yh(78 - A / 2)] ], {renk:'muted', w:1, kesik:true});
        s += S.cizgi(pts, {renk:'crit', w:3});
        const sn = (t * 6) % 60; s += S.daire(X(sn), Yh(hr(sn)), 6, {dolgu:'crit', renk:'paper', w:2});
        s += S.rozet(x1 - (dar ? 70 : 90), y0 - 4, 'Diferencia ' + Math.round(A) + ' lpm', {renk:A > 10 ? 'ok' : 'crit', dolgu:A > 10 ? 'ok-soft' : 'crit-soft'});
        // İndüksiyon sonrası yanıt
        const z0 = dar ? 232 : 206, z1 = dar ? 360 : 300, ix = dar ? 130 : 220, ex = W - 18;
        const bas = z0 + 30, d = 14 + 40 * u, r = 26 * (1 - u), kb = [], kh = [];
        for (let x = x0; x <= ex; x += 4) { const q = x < ix ? 0 : Math.min(1, (x - ix) / 50), geri = x < ix ? 0 : Math.max(0, (x - ix - 60) / (ex - ix - 60)); kb.push([x, bas + 34 + d * q * (1 - .5 * (1 - u) * geri)]); kh.push([x, bas + 6 - r * q]); }
        s += S.t(x0, z0 + 2, dar ? 'Tras la inducción (esquema)' : 'Presión arterial y FC tras la inducción (esquema)', {c:'k b'});
        s += P(S, `M${x0} ${z0 + 14} V${z1} H${ex}`, 'line', 'none', 1.5) + S.cizgi([ [ix, z0 + 14], [ix, z1] ], {renk:'muted', w:1.5, kesik:true}) + S.t(ix + 6, z1 - 6, 'Inducción', {c:'k m'});
        s += S.cizgi(kh, {renk:'basic', w:3}) + S.cizgi(kb, {renk:'crit', w:3});
        s += S.t(x0 - 6, bas + 10, 'KH', {a:'end', c:'k b', renk:'basic'}) + S.t(x0 - 6, bas + 40, 'KB', {a:'end', c:'k b', renk:'crit'});
      } else if (k === 1) {
        // Gastroparezi: mide boşalması
        const ox = dar ? 18 : 30, oy = dar ? 14 : 22, N = 12;
        const kalan = Math.max(0, N - Math.floor(N * ((t / 9) % 1) * (1 - .85 * u)));
        const dene = [ [70, 92], [92, 132], [124, 182], [58, 142], [100, 100], [150, 190], [80, 172], [200, 186], [112, 152], [62, 112], [178, 176], [136, 190] ];
        let m = P(S, 'M254 138 C282 134 300 140 300 168 L300 222', 'warn', 'none', 24) + P(S, 'M254 138 C282 134 300 140 300 168 L300 222', 'warn-soft', 'none', 17);
        m += P(S, 'M110 0 L108 40 C90 22 42 20 36 70 C30 140 70 202 140 205 C200 210 240 182 254 152 L256 124 C232 150 200 166 170 160 C140 155 126 120 134 80 C137 60 134 46 132 40 L132 0', 'warn', 'warn-soft', 3);
        m += P(S, 'M60 80 C72 110 66 140 90 170 M90 70 C100 110 98 140 130 180 M170 186 C200 184 222 170 236 150', 'warn', 'none', 1.5, .45);
        m += EL(S, 256, 138, 6, 14, 'warn', 'warn', 1.5);
        dene.slice(0, kalan).forEach(([x, y]) => { m += S.daire(x, y, 6, {renk:'ok', dolgu:'ok-soft', w:1.4}); });
        m += S.akis([ [226, 172], [256, 138], [298, 156], [300, 220] ], t, {renk:'ok', n:1 + Math.round(3 * (1 - u)), r:5, hiz:.1 + .3 * (1 - u)});
        m += S.t(142, 16, 'Esófago', {c:'k'}) + S.t(56, 44, 'Fundus', midK) + S.t(196, 222, 'Antro', midK) + S.t(264, 112, 'Píloro', {c:'k'}) + S.t(292, 238, 'Duodeno', {a:'end', c:'k'});
        s += G(ox, oy, m);
        const gx = dar ? 20 : 372, gy = dar ? 290 : 70, gw = dar ? 320 : 244;
        s += S.t(gx, gy, 'Residuo gástrico', {c:'k b'}) + S.kutu(gx, gy + 14, gw, 18, {r:9, renk:'line', dolgu:'paper'}) + S.kutu(gx, gy + 14, gw * kalan / N, 18, {r:9, renk:'ok', dolgu:'ok-soft'});
        s += S.t(gx, gy + 64, u >= .5 ? 'Vaciamiento lento' : 'Vaciamiento conservado', {c:'b', renk:u >= .5 ? 'crit' : 'ok'});
        s += S.t(gx, gy + 92, dar ? 'Pregunte por saciedad precoz' : ['Pregunte por saciedad precoz;', 'la gastroparesia puede darse sin', 'signos autonómicos cardiacos'], {c:'k'});
      } else {
        // Glikozilasyon: eklem hareketi kısıtlanır
        const ox = dar ? 14 : 24, oy = dar ? 26 : 40, th = 40 - 28 * u, an = th * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / 4)), R = 118;
        const rad = a => a * Math.PI / 180;
        let j = P(S, `M172 100 L${172 + R} 100 A${R} ${R} 0 0 1 ${S.f(172 + R * Math.cos(rad(40)))} ${S.f(100 + R * Math.sin(rad(40)))}Z`, 'muted', 'none', 1.5, .8, '5 4');
        j += P(S, `M172 100 L${172 + R} 100 A${R} ${R} 0 0 1 ${S.f(172 + R * Math.cos(rad(th)))} ${S.f(100 + R * Math.sin(rad(th)))}Z`, th > 25 ? 'ok' : 'crit', th > 25 ? 'ok-soft' : 'crit-soft', 1.5, .8);
        j += P(S, 'M0 76 H124 C146 62 198 68 198 100 C198 132 146 138 124 124 H0Z', 'muted', 'paper', 2.5);
        j += `<g transform="rotate(${S.f(an)} 172 100)">` + P(S, 'M212 72 C196 84 196 116 212 128 L300 122 V78Z', 'muted', 'paper', 2.5) + '</g>';
        j += EL(S, 186, 100, 48, 44, 'basic', 'none', 2, .8, 1);
        for (let i = 0; i < 5; i++) { const y = 70 + i * 15; j += P(S, `M146 ${y} Q166 ${y - 6} 186 ${y} T226 ${y}`, 'basic', 'none', 1.6, .7); }
        const nb = Math.round(10 * u);
        for (let i = 0; i < nb; i++) { const x = 152 + (i % 5) * 16, y = 70 + Math.floor(i / 5) * 30 + 15 * ((i % 2)); j += P(S, `M${x} ${y} V${y + 15}`, 'warn', 'none', 3) + S.daire(x, y + 7.5, 3.6, {renk:'paper', dolgu:'warn', w:1}); }
        j += S.t(186, 44, 'Cápsula articular y colágeno', midK) + S.t(250, 204, 'Rango de movimiento', midB);
        s += G(ox, oy, j);
        const gx = dar ? 24 : 380, gy = dar ? 250 : 64;
        s += S.daire(gx + 6, gy - 5, 5, {renk:'paper', dolgu:'warn', w:1}) + S.t(gx + 18, gy, 'Enlace cruzado glucosilado', {c:'k'});
        s += P(S, `M${gx} ${gy + 22} h20`, 'muted', 'none', 2, 1, '5 4') + S.t(gx + 26, gy + 27, 'Rango normal', {c:'k'});
        s += S.t(gx, gy + 60, dar ? 'Intubación difícil en la diabetes tipo 1' : 'Intubación difícil en la diabetes tipo 1', {c:'k b'}) + S.t(gx, gy + 80, 'Hasta 3 de cada 10 pacientes', {c:'k'});
        for (let i = 0; i < 10; i++) s += P(S, `M${gx + 10 + i * 22} ${gy + 100} v22`, i < 3 ? 'crit' : 'line', 'none', 10, 1);
      }
      return s;
    },
    metin:p => {
      const k = +p.d, u = p.u / 100, A = Math.round(15 - 12 * u);
      const ek = k === 0 ? ' La diferencia de frecuencia cardiaca con la respiración profunda es normalmente >10 lpm; con este ajuste es ≈' + A + ' lpm' + (A > 10 ? '.' : ', lo que sugiere neuropatía autonómica.') + ' [[K7 s. 1411]]'
        : '';
      return KL14A_YOLLAR.risk[k][4] + ek;
    }
  });

  /* 6) Oral antidiyabetiklerin kesilme zamanı */
  VIZ.kl14a_ilac = el => SEKIL.sahne(el, {
    baslik:'¿Cuántos días antes de la cirugía se suspenden los antidiabéticos orales?', vb:[640,330], vbDar:[360,430],
    secenek:{id:'d', ad:'Fármaco', liste:KL14A_YOLLAR.ilac.map(([ad], i) => ({d:String(i), ad}))},
    param:[{id:'gun', ad:'Días respecto a la cirugía', min:-6, max:3, adim:.5, deger:-2.5, birim:'días'}],
    ciz:(S, t, p) => {
      const sec = +p.d, dar = S.dar, W = S.w, g = p.gun;
      const x0 = dar ? 18 : 196, x1 = W - 18, X = d => x0 + (x1 - x0) * (d + 6) / 9;
      const satir = [{ad:'Metformina', k:-2, k2:-1, s:0}, {ad:'Sulfonilurea', k:-2, k2:-1, s:-1}, {ad:dar ? 'Cana-, dapa-, empagliflozina' : ['Cana-, dapa-,', 'empagliflozina'], k:-3, s:1}, {ad:'Ertugliflozina', k:-4, s:2}];
      const top = dar ? 46 : 44, rh = dar ? 80 : 58, ax = top + 4 * rh + (dar ? 6 : 10);
      let s = S.kutu(X(0), top - 8, X(3) - X(0), ax - top + 8, {r:0, renk:'ok-soft', dolgu:'ok-soft'});
      s += S.t(X(0) - 6, top - 16, 'Cirugía', {a:'end', c:'k b'}) + S.t(X(0) + 6, top - 16, dar ? 'Con la ingesta oral' : 'Al reanudarse la ingesta oral', {c:'k b', renk:'ok'});
      satir.forEach((r, i) => {
        const y = top + i * rh + (dar ? 40 : 22), on = g < (r.k2 ?? r.k), sel = r.s === sec;
        if (sel) s += S.kutu(dar ? 4 : 8, y - (dar ? 40 : 24), W - (dar ? 8 : 16), dar ? 66 : 48, {r:8, renk:'accent', dolgu:'accent-soft', soluk:false});
        const px = dar ? 26 : 30, py = dar ? y - 22 : y;
        s += P(S, `M${px - 14} ${py} a7 7 0 0 1 7 -7 h7 v14 h-7 a7 7 0 0 1 -7 -7Z`, 'clin', on && g < 0 ? 'clin' : 'paper', 1.6) + P(S, `M${px} ${py - 7} h7 a7 7 0 0 1 0 14 h-7Z`, 'clin', 'paper', 1.6, 1, on && g < 0 ? '' : '3 3');
        s += S.t(px + 22, py + (Array.isArray(r.ad) ? -3 : 5), r.ad, {c:'k b'});
        const son = r.k2 ?? r.k;
        s += S.kutu(X(-6), y - 8, X(r.k) - X(-6), 16, {r:8, renk:'clin', dolgu:'clin-soft'});
        if (r.k2) s += S.kutu(X(r.k), y - 8, X(r.k2) - X(r.k), 16, {r:3, renk:'warn', dolgu:'warn-soft'}) + S.t((X(r.k) + X(r.k2)) / 2, y - 13, '24–48 h', midK);
        else s += S.t(X(r.k), dar ? y + 25 : y - 13, 'al menos ' + -r.k + ' días', midK);
        s += S.kutu(X(son), y - 8, X(0) - X(son), 16, {r:3, renk:'muted', dolgu:'paper', kesik:true});
        s += P(S, `M${X(.6)} ${y} H${X(3) - 6}`, 'ok', 'none', 2, 1, '6 5') + P(S, `M${X(3) - 12} ${y - 6} L${X(3) - 4} ${y} L${X(3) - 12} ${y + 6}`, 'ok', 'none', 2);
      });
      s += P(S, `M${X(0)} ${top - 8} V${ax}`, 'ink', 'none', 2.5);
      s += P(S, `M${x0} ${ax} H${x1}`, 'line', 'none', 1.5);
      for (let d = -6; d <= 3; d++) s += P(S, `M${X(d)} ${ax} v5`, 'line', 'none', 1.5) + S.t(X(d), ax + 21, d > 0 ? '+' + d : String(d).replace('-', '−'), midK);
      s += S.t((x0 + x1) / 2, ax + 44, 'Días respecto a la cirugía', midK);
      s += P(S, `M${X(g)} ${top - 4} V${ax}`, 'accent', 'none', 2.5) + P(S, `M${X(g) - 7} ${ax + 1} l7 -10 l7 10Z`, 'accent', 'accent', 1) + S.daire(X(g), top - 4, 5, {renk:'paper', dolgu:'accent', w:1.5});
      if (!dar) s += S.t(24, ax + 21, 'Cápsula llena: sigue la toma', {c:'k m'});
      return s;
    },
    metin:p => {
      const g = p.gun, liste = [['metformina', -1], ['sulfonilurea', -1], ['canagliflozina, dapagliflozina y empagliflozina', -3], ['ertugliflozina', -4]].filter(([, d]) => g >= d).map(([ad]) => ad);
      const gun = g < 0 ? `Deben haberse suspendido ${tr(-g)} días antes de la cirugía: ${liste.length ? liste.join(', ') : 'todavía ninguno'}. [[K7 s. 1414]] `
        : 'Tras la cirugía, los fármacos se reanudan cuando se recupera la ingesta oral habitual. [[K7 s. 1414]] ';
      return gun + KL14A_YOLLAR.ilac[+p.d][4];
    }
  });

  /* 7) İnsülin yolu: subkütan depo, IV infüzyon, kişisel pompa */
  VIZ.kl14a_yol = el => SEKIL.sahne(el, {
    baslik:'Cómo llega la insulina al plasma', vb:[640,350], vbDar:[360,470], hareket:true, sure:10,
    secenek:{id:'d', ad:'Vía', liste:KL14A_YOLLAR.yol.map(([ad], i) => ({d:String(i), ad}))},
    param:[{id:'perf', ad:'Perfusión de piel y músculo', min:10, max:100, adim:10, deger:40, birim:'%'}],
    ciz:(S, t, p) => {
      const k = +p.d, q = p.perf / 100, dar = S.dar;
      const T = dar ? [8, 230] : [238, 80], sc = dar ? .88 : 1, gl = (x, y) => [T[0] + x * sc, T[1] + y * sc];
      // doku kesiti (yerel 390 × 225)
      let d = P(S, 'M0 40 C60 37 120 43 190 40 C260 37 320 43 390 40 V50 H0Z', 'warn', 'warn-soft', 1.6);
      d += S.kutu(0, 50, 390, 28, {r:0, renk:'crit-soft', dolgu:'crit-soft'}) + S.kutu(0, 78, 390, 72, {r:0, renk:'warn-soft', dolgu:'paper'});
      [[30, 96], [70, 128], [150, 132], [200, 92], [240, 140], [300, 96], [350, 138], [20, 136], [110, 140], [340, 90]].forEach(([x, y]) => { d += EL(S, x, y, 20, 11, 'warn', 'warn-soft', 1.2, .8); });
      d += S.kutu(0, 150, 390, 75, {r:0, renk:'crit', dolgu:'crit-soft'});
      for (let y = 160; y < 222; y += 10) d += P(S, `M0 ${y} H390`, 'crit', 'none', 1, .25);
      d += P(S, 'M200 112 H390 V132 H200 C190 132 190 112 200 112Z', 'basic', 'basic-soft', 2.5);
      const kap = 'M30 98 C70 104 110 112 150 100 C170 94 186 116 200 122';
      d += P(S, kap, 'crit', 'none', 7) + P(S, kap, 'crit-soft', 'none', 3.5);
      d += S.akis([ [30, 98], [110, 110], [150, 100], [200, 122], [390, 122] ], t, {renk:'crit', n:1 + Math.round(5 * q), r:3, hiz:.05 + .2 * q});
      d += S.t(384, 70, 'Piel', {a:'end', c:'k'}) + S.t(384, 104, 'Grasa subcutánea', {a:'end', c:'k'}) + S.t(384, 194, 'Músculo', {a:'end', c:'k'}) + S.t(212, 150, 'Vena', {c:'k b', renk:'basic'});
      let o = '', lab = '';
      if (k === 0) {
        const r = 24 * (1 - .65 * q * (t / 10));
        d += EL(S, 110, 104, r + 4, r * .6 + 3, 'clin', 'clin-soft', 2) + S.t(110, 150, 'Depósito', midB);
        d += S.akis([ [110, 104], [150, 100], [200, 122], [390, 122] ], t, {renk:'clin', n:1 + Math.round(4 * q), r:4, hiz:.06 + .22 * q});
        const tip = gl(110, 104), a = rad(dar ? 75 : 40), oX = tip[0] - 210 * Math.cos(a), oY = tip[1] - 210 * Math.sin(a);
        o += `<g transform="translate(${S.f(oX)} ${S.f(oY)}) rotate(${dar ? 75 : 40})">` + P(S, 'M110 0 H210', 'muted', 'none', 2) + S.kutu(0, -11, 110, 22, {r:4, renk:'muted', dolgu:'paper'}) + S.kutu(54, -9, 54, 18, {r:3, renk:'clin', dolgu:'clin-soft'}) + P(S, 'M-44 0 H54 M-44 -12 V12 M52 -9 V9', 'ink', 'none', 3) + '</g>';
        lab = S.t(dar ? 120 : 20, dar ? 64 : 260, dar ? ['Inyección subcutánea', '(media dosis matutina de NPH)'] : ['Inyección subcutánea', '(media dosis matutina de NPH)'], {c:'k b'});
      } else if (k === 1) {
        d += P(S, 'M250 40 L290 120', 'muted', 'none', 4);
        d += S.akis([ [250, 40], [290, 120], [390, 122] ], t, {renk:'clin', n:4, r:4, hiz:.3});
        const pm = dar ? [10, 54] : [20, 170], bg = dar ? [278, 14] : [44, 22];
        o += G(pm[0], pm[1], S.kutu(0, 40, 200, 80, {r:12, renk:'muted', dolgu:'paper'}) + S.kutu(14, 56, 80, 38, {r:4, renk:'basic', dolgu:'basic-soft'}) + [120, 146, 172].map(x => S.daire(x, 76, 8, {renk:'muted', dolgu:'paper'})).join('')
          + S.kutu(10, 10, 26, 30, {r:3, renk:'ink', dolgu:'line'}) + P(S, 'M36 25 H52', 'ink', 'none', 4) + S.kutu(52, 14, 112, 22, {r:4, renk:'muted', dolgu:'paper'}) + S.kutu(60, 16, 96, 18, {r:3, renk:'clin', dolgu:'clin-soft'}) + P(S, 'M164 25 H174', 'muted', 'none', 3));
        o += G(bg[0], bg[1], P(S, 'M8 0 H42 Q50 0 50 10 V62 Q50 76 36 84 H14 Q0 76 0 62 V10 Q0 0 8 0Z', 'muted', 'paper', 2) + P(S, 'M3 30 H47 V62 Q47 74 35 80 H15 Q3 74 3 62Z', 'warn-soft', 'warn-soft', 1) + S.kutu(18, 90, 14, 22, {r:3, renk:'muted', dolgu:'paper'}));
        const yy = dar ? [250, 214] : [236, 96], uc = gl(250, 40), sy = [pm[0] + 176, pm[1] + 25], ba = [bg[0] + 25, bg[1] + 114];
        o += P(S, `M${sy[0]} ${sy[1]} C${sy[0] + 40} ${sy[1]} ${yy[0] - 40} ${yy[1] + 30} ${yy[0]} ${yy[1]}`, 'clin', 'none', 2.5);
        o += P(S, `M${ba[0]} ${ba[1]} C${ba[0]} ${ba[1] + 40} ${yy[0] - 30} ${yy[1] - 20} ${yy[0]} ${yy[1]}`, 'warn', 'none', 2.5);
        o += P(S, `M${yy[0]} ${yy[1]} C${yy[0] + 30} ${yy[1]} ${uc[0] - 10} ${uc[1] - 30} ${uc[0]} ${uc[1] - 6}`, 'ink', 'none', 2.5) + S.daire(yy[0], yy[1], 5, {renk:'ink', dolgu:'paper'}) + S.kutu(uc[0] - 7, uc[1] - 14, 14, 10, {r:2, renk:'ink', dolgu:'basic-soft'});
        o += S.akis([ [sy[0], sy[1]], [yy[0], yy[1]], [uc[0], uc[1] - 6] ], t, {renk:'clin', n:3, r:3.4, hiz:.3});
        lab = S.t(pm[0] + 100, pm[1] + 140, 'Bomba de jeringa · 1 U/mL', midB) + S.t(bg[0] + (dar ? -6 : 60), bg[1] + (dar ? 132 : 50), 'D5W', {a:dar ? 'end' : 'start', c:'k b'}) + S.t(yy[0] + 12, yy[1] + (dar ? 20 : -12), 'Vía dedicada', {c:'k'});
      } else {
        d += P(S, 'M140 40 L150 100', 'muted', 'none', 3) + EL(S, 150, 102, 9, 6, 'clin', 'clin-soft', 1.6);
        d += S.akis([ [150, 102], [200, 122], [390, 122] ], t, {renk:'clin', n:2, r:4, hiz:.12});
        const pm = dar ? [30, 110] : [60, 160], uc = gl(140, 40), an = [pm[0] + 110, pm[1] + 30];
        o += G(pm[0], pm[1], S.kutu(0, 0, 110, 60, {r:14, renk:'muted', dolgu:'paper'}) + S.kutu(10, 10, 56, 28, {r:4, renk:'basic', dolgu:'basic-soft'}) + S.daire(88, 30, 9, {renk:'muted', dolgu:'paper'}));
        o += P(S, `M${an[0]} ${an[1]} C${an[0] + 60} ${an[1]} ${uc[0] - 10} ${uc[1] - 60} ${uc[0]} ${uc[1] - 6}`, 'clin', 'none', 2.5) + EL(S, uc[0], uc[1] - 4, 16, 5, 'muted', 'paper', 1.6);
        o += S.akis([ [an[0], an[1]], [uc[0] - 20, uc[1] - 40], [uc[0], uc[1] - 6] ], t, {renk:'clin', n:2, r:3.2, hiz:.15});
        lab = S.t(pm[0] + 55, pm[1] + 84, ['Bomba personal de', 'insulina · ritmo basal'], midB);
      }
      return G(T[0], T[1], d, sc) + o + lab;
      function rad(a) { return a * Math.PI / 180; }
    },
    metin:p => {
      const k = +p.d, q = p.perf;
      const ek = k === 0 ? ' Perfusión (%):' + q + ': la absorción desde el depósito ' + (q < 50 ? 'se ralentiza' : 'se acelera') + '; esta variabilidad hace que la absorción durante la cirugía sea impredecible. [[K7 s. 1412]]'
        : k === 1 ? ' Aunque cambie la perfusión, la insulina llega directamente a la vena a la velocidad programada: solución de 1 U/mL, inicio a 0,1 U/kg/h o menos. [[K7 s. 1413]]' : '';
      return KL14A_YOLLAR.yol[k][4] + ek;
    }
  });

  /* 8) İnsülin preparatlarının zaman–etki eğrisi (K7 Tablo 35–5) */
  VIZ.kl14a_zaman = el => {
    const etki = (z, h) => {
      const m = h * 60, on = (z.aralik[0][0] + z.aralik[0][1]) / 2, p1 = z.aralik[1][0], p2 = z.aralik[1][1], son = (z.aralik[2][0] + z.aralik[2][1]) / 2;
      const sm = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
      if (m <= on) return 0; if (m < p1) return 100 * sm((m - on) / (p1 - on)); if (m <= p2) return 100; return 100 * (1 - sm((m - p2) / (son - p2)));
    };
    const evre = (z, h) => { const m = h * 60; return m < z.aralik[0][0] ? 'acción no iniciada' : m < z.aralik[1][0] ? 'acción creciente' : m <= z.aralik[1][1] ? 'en la fase de pico' : m < z.aralik[2][0] ? 'acción decreciente' : m <= z.aralik[2][1] ? 'en el intervalo de fin del efecto' : 'la acción debería haber terminado'; };
    const renkler = ['clin', 'accent', 'basic'];
    return SEKIL.grafik(el, {
      baslik:'Acción relativa de la insulina tras la inyección', vb:[640,350], vbDar:[370,380],
      x:{min:0, max:24, ad:'Tras la inyección (horas)', adimlar:[0,4,8,12,16,20,24]},
      y:{min:0, max:110, ad:'Acción relativa (%)', adimlar:[0,50,100]},
      secenek:{id:'tip', ad:'Preparado', liste:KL14A_ZAMAN.map((z, i) => ({d:String(i), ad:z.ad}))},
      param:[{id:'h', ad:'Tiempo transcurrido', min:0, max:24, adim:.5, deger:2, birim:'h'}],
      bolgeler:p => { const z = KL14A_ZAMAN[+p.tip]; return z.aralik.map((a, i) => ({x1:a[0] / 60, x2:a[1] / 60, renk:['ok-soft', 'accent-soft', 'crit-soft'][i]})); },
      dikey:p => [{x:p.h, renk:'ink'}],
      ek:(S, p, X, Y) => {
        let s = '';
        KL14A_ZAMAN.forEach((z, i) => {
          const pts = [], on = i === +p.tip;
          for (let h = 0; h <= 24; h += .1) pts.push([X(h), Y(etki(z, h))]);
          s += S.cizgi(pts, {renk:renkler[i], w:on ? 3.5 : 2, kesik:!on, soluk:false});
          const lx = S.dar ? X(13) : X(15.5), ly = Y(104) + i * 22;
          s += S.cizgi([ [lx, ly - 5], [lx + 26, ly - 5] ], {renk:renkler[i], w:on ? 3.5 : 2, kesik:!on}) + S.t(lx + 32, ly, z.ad, {c:'k b', renk:renkler[i]});
          s += S.daire(X(p.h), Y(etki(z, p.h)), on ? 6 : 4, {dolgu:renkler[i], renk:'paper', w:2});
        });
        const z = KL14A_ZAMAN[+p.tip];
        z.aralik.forEach((a, i) => { const w = X(a[1] / 60) - X(a[0] / 60); if (w > 44) s += S.t((X(a[0] / 60) + X(a[1] / 60)) / 2, Y(0) - 8, ['Inicio', 'Pico', 'Final'][i], {a:'middle', c:'k m'}); });
        return s;
      },
      okuma:p => {
        const h = p.h;
        return KL14A_ZAMAN[+p.tip].metin + ' ' + `A las ${tr(h)} h de la inyección: ${KL14A_ZAMAN.map(z => z.ad + ' ' + evre(z, h)).join(' · ')}. Las bandas de color son los intervalos de inicio, pico y final del preparado seleccionado.`;
      }
    });
  };

  /* 9) Yatak başı glukometre (GPT Image) */
  VIZ.kl14a_cihaz = el => SEKIL.cizim(el,{
    baslik:'Glucómetro a pie de cama', giris:'Seleccione la tira en la que se aplica la muestra y la pantalla en la que se lee el resultado. [[K7 s. 1407]] [[K7 s. 1415]]',
    gorunumler:[{ad:'Vista frontal',resim:'../img/klinik/14a-glukometre.webp',en:1024,boy:1024,noktalar:[
      {ad:'Tira reactiva',x:512,y:965,metin:'El dispositivo descrito en el libro mide el cambio de color de una tira impregnada de glucosa oxidasa sobre la que se aplica una gota de sangre. [[K7 s. 1415]]'},
      {ad:'Pantalla de resultados',x:512,y:275,metin:'Los dispositivos nuevos muestran la glucosa plasmática calculada, aunque la muestra sea sangre total. [[K7 s. 1407]]'}
    ]}]
  });

  VIZ.kl14a_yol_res = el => SEKIL.cizim(el, {
    baslik: 'Línea de infusión dedicada a insulina y dextrosa',
    giris: 'Examine cómo se unen la bomba de jeringa y la línea de dextrosa en una vía venosa dedicada. [[K7 s. 1413]]',
    gorunumler: [{
      ad: 'Disposición de la vía intravenosa dedicada', resim: '../img/klinik/14a-insulin-hat.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 205, y: 375, ad: 'Bomba de jeringa (insulina regular 1 U/mL)', metin: 'La insulina regular se añade a suero salino isotónico a 1 U/mL; la velocidad inicial es de 0,1 U/kg/h o menos. [[K7 s. 1413]]' },
        { x: 660, y: 300, ad: 'Bolsa y bomba de dextrosa (SG5%)', metin: 'La infusión de dextrosa se administra por la misma línea dedicada que la insulina; si el paciente presenta hipoglucemia (<100 mg/dL), puede añadirse dextrosa. [[K7 s. 1413]]' },
        { x: 636, y: 463, ad: 'Conexión en Y', metin: 'Las infusiones de insulina y dextrosa confluyen en una sola línea dedicada, de modo que otros líquidos y fármacos de la cirugía no modifican la velocidad de forma involuntaria. [[K7 s. 1413]]' },
        { x: 655, y: 542, ad: 'Catéter intravenoso dedicado', metin: 'La vía dedicada a las infusiones de dextrosa e insulina evita cambios involuntarios de velocidad causados por otros líquidos y fármacos. [[K7 s. 1413]]' },
        { x: 918, y: 350, ad: 'Línea de mantenimiento aparte', metin: 'Los demás líquidos y fármacos perioperatorios se administran por esta vía independiente; como la insulina desplaza el potasio al interior de la célula, puede ser útil añadir, por ejemplo, 20 mEq de KCl a cada litro de líquido de mantenimiento. [[K7 s. 1413–1414]]' }
      ]
    }]
  });

  VIZ.kl14a_risk_res = el => SEKIL.cizim(el, {
    baslik: 'Extensión cervical limitada y exploración de la vía aérea en el paciente diabético',
    giris: 'Examine cómo la rigidez articular dificulta la intubación en la diabetes tipo 1 de larga evolución. [[K7 s. 1404]] [[K7 s. 1411]]',
    gorunumler: [{
      ad: 'Perfil lateral del cuello y la mandíbula', resim: '../img/klinik/14a-hava-yolu.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 503, y: 435, ad: 'Articulación temporomandibular', metin: 'La hiperglucemia crónica provoca glucosilación de las proteínas tisulares y reduce el movimiento articular; la movilidad de la articulación temporomandibular se evalúa antes de la cirugía. [[K7 s. 1411]]' },
        { x: 535, y: 515, ad: 'Unión craneocervical', metin: 'Como la glucosilación reduce el movimiento articular, antes de la cirugía se evalúa la movilidad del cuello, es decir, el movimiento de las articulaciones de la unión craneocervical. [[K7 s. 1411]]' },
        { x: 508, y: 575, ad: 'Columna cervical', metin: 'La movilidad de la columna cervical se evalúa antes de la cirugía; en la diabetes tipo 1 se ha descrito una intubación difícil hasta en un 30% de los casos. [[K7 s. 1404]]' },
        { x: 292, y: 416, ad: 'Apertura bucal limitada', metin: 'La evaluación previa de la movilidad de la articulación temporomandibular y del cuello tiene por objeto reducir el riesgo de una intubación difícil imprevista. [[K7 s. 1404]] [[K7 s. 1411]]' }
      ]
    }]
  });
})();
