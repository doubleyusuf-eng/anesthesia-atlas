(function () {
  'use strict';
  const VIZ = window.VIZ;
  const D = YB01C_DALLAR;
  const mid = { a: 'middle', c: 'b' }, midk = { a: 'middle', c: 'k' }, bk = { c: 'b k' };

  // Ortak çizim yardımcıları
  const P = (S, d, c, fill, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(fill || 'none')};stroke:${S.renk(c || 'none')};stroke-width:${w}${ek};stroke-linejoin:round;stroke-linecap:round"/>`;
  const G = (x, y, c, k) => `<g transform="translate(${x} ${y})${k ? ' scale(' + k + ')' : ''}">${c}</g>`;
  const op = (o, c) => `<g style="opacity:${o}">${c}</g>`;
  const elips = (S, x, y, rx, ry, c, fill, w = 1.4) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" style="fill:${S.renk(fill)};stroke:${S.renk(c)};stroke-width:${w}"/>`;
  // İki kenarlı boru: koyu duvar + açık lümen
  const boru = (S, d, w, r = 'clin') => P(S, d, r, null, w) + P(S, d, r + '-soft', null, w - 4);
  const secim = (ad, kontrol) => ({ id: 'dal', ad: kontrol, liste: D[ad].map(([a], i) => ({ d: String(i), ad: a })) });
  const g = (x, m, s, a) => a * Math.exp(-0.5 * ((x - m) / s) ** 2);
  const yuvarla = pts => pts.map(([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 10) / 10]);

  // Kalp ön kesiti: iki atriyum, iki ventrikül, eğri septum (yerel 16–168 × 26–160)
  function kalp(S, vurgu) {
    const A = vurgu === 'a', V = vurgu === 'v';
    return P(S, 'M40 30 C22 40 16 70 26 92 C50 88 70 86 88 84 C90 70 91 54 92 40 C75 30 55 26 40 30Z', 'basic', A ? 'accent-soft' : 'basic-soft', A ? 2.6 : 1.6) +
      P(S, 'M92 40 C91 54 90 70 88 84 C112 83 138 82 162 82 C160 60 140 38 112 32 C104 32 98 35 92 40Z', 'basic', A ? 'accent-soft' : 'basic-soft', A ? 2.6 : 1.6) +
      P(S, 'M26 92 C50 88 70 86 88 84 C96 104 112 136 128 156 C90 152 44 130 26 92Z', 'clin', V ? 'accent-soft' : 'clin-soft', V ? 2.6 : 1.6) +
      P(S, 'M88 84 C112 83 138 82 162 82 C168 110 166 140 150 158 C140 158 134 157 128 156 C112 136 96 104 88 84Z', 'clin', V ? 'accent-soft' : 'clin-soft', V ? 2.6 : 1.6) +
      P(S, 'M150 158 C156 130 152 104 140 92', 'clin', null, 1, ';opacity:.45') +
      P(S, 'M40 140 C46 118 52 104 62 96', 'clin', null, 1, ';opacity:.45');
  }
  // Böbrek: fasulye biçimi, korteks–medulla sınırı, piramitler, adrenal (yerel 44–130 × 50–234)
  function bobrek(S, o = {}) {
    let s = P(S, 'M60 80 C95 60 130 80 130 150 C130 220 95 240 60 220 C38 207 50 180 62 170 C70 160 70 140 62 130 C50 120 38 95 60 80Z', 'clin', 'clin-soft', 2) +
      P(S, 'M66 94 C92 80 116 96 116 150 C116 206 92 222 66 208', 'clin', null, 1, ';opacity:.5;stroke-dasharray:4 4');
    [[100, 112], [106, 150], [100, 188]].forEach(([x, y]) => { s += P(S, `M${x + 12} ${y - 12} L${x - 16} ${y} L${x + 12} ${y + 12}Z`, 'clin', 'paper', 1, ';opacity:.55'); });
    s += P(S, 'M66 82 C72 60 92 50 108 60 C118 68 114 80 102 80 C90 76 78 84 66 82Z', 'warn', o.adrenal ? 'accent-soft' : 'warn-soft', o.adrenal ? 2.6 : 1.4);
    return s;
  }

  /* 1) Hacim algılayıcıları → böbrekte sodyum atılımı [[K7 s. 2162–2165]] */
  VIZ.yb01c_hacim = el => SEKIL.sahne(el, {
    vb: [640, 305], vbDar: [360, 615], hareket: true, baslik: 'Sensores de volumen y riñón',
    secenek: secim('hacim', 'Origen de la señal'),
    ciz: (S, t, p) => {
      const i = Number(p.dal), dar = S.dar;
      const ax = dar ? 20 : 0, bx = dar ? 20 : 320, by = dar ? 310 : 0;
      const a = (x, y) => [x + ax, y], b = (x, y) => [x + bx, y + by];
      const tutulum = [0, 1, 5].includes(i);
      // A paneli: aort, karotis, kalp, hipofiz
      let A = boru(S, 'M135 172 C133 130 150 112 180 110 C215 108 236 125 236 160 L236 300', 15) +
        boru(S, 'M163 112 L160 74', 10) +
        boru(S, 'M157 58 C153 40 151 24 149 6', 8) + boru(S, 'M163 66 C173 50 181 32 185 8', 7) +
        elips(S, 157, 64, 9, 13, i === 0 ? 'accent' : 'clin', i === 0 ? 'accent-soft' : 'clin-soft', i === 0 ? 2.6 : 1.4) +
        G(40, 135, kalp(S, i === 2 ? 'a' : i === 3 ? 'v' : '')) +
        P(S, 'M280 50 L280 64', 'warn', null, 3) +
        P(S, 'M266 68 C264 82 274 90 284 88 C296 86 298 72 290 66 C282 62 272 62 266 68Z', i === 5 ? 'accent' : 'warn', i === 5 ? 'accent-soft' : 'warn-soft', i === 5 ? 2.6 : 1.4) +
        S.t(142, 68, 'Seno carotídeo', { a: 'end', c: 'k' }) + S.t(281, 108, 'Hipófisis', midk) +
        S.t(95, 200, 'AD', midk) + S.t(166, 198, 'AI', midk) + S.t(102, 258, 'VD', midk) + S.t(170, 254, 'VI', midk) +
        S.t(250, 200, 'Aorta', { c: 'k m' });
      // B paneli: böbrek, nefron yakın planı, idrar Na⁺ göstergesi
      const tub = 'M216 72 C232 64 238 84 226 90 C212 96 220 112 236 106 C248 100 252 112 246 122 L246 200 C246 216 264 216 264 200 L264 104 C264 86 278 72 290 80 C300 88 298 96 300 104 L300 250';
      const hedef = [
        'M216 72 C232 64 238 84 226 90 C212 96 220 112 236 106 C248 100 252 112 246 122',
        'M264 104 C264 86 278 72 290 80 C300 88 298 96 300 104',
        'M300 104 L300 250', 'M300 104 L300 250', 'M216 72 C232 64 238 84 226 90', 'M300 104 L300 250'][i];
      const tubPts = [ [216, 72], [232, 68], [230, 88], [220, 100], [236, 106], [246, 122], [246, 200], [255, 212], [264, 200], [264, 104], [278, 76], [296, 88], [300, 104], [300, 250] ];
      let B = bobrek(S, { adrenal: i === 1 }) +
        `<rect x="108" y="100" width="16" height="16" rx="3" style="fill:none;stroke:${S.renk('muted')};stroke-width:1.4;stroke-dasharray:3 3"/>` +
        S.cizgi([ [124, 100], [146, 18] ], { renk: 'muted', w: 1, kesik: true }) + S.cizgi([ [124, 116], [146, 266] ], { renk: 'muted', w: 1, kesik: true }) +
        `<rect x="146" y="18" width="172" height="248" rx="12" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.4"/>` +
        boru(S, 'M150 40 L184 56', 8) + boru(S, 'M186 74 L156 92', 7) +
        S.daire(200, 64, 18, { renk: 'basic', dolgu: i === 4 ? 'accent-soft' : 'paper', w: i === 4 ? 2.6 : 1.6 }) +
        [[194, 58], [204, 56], [207, 67], [197, 71], [200, 63]].map(([x, y]) => S.daire(x, y, 5, { renk: 'clin', dolgu: 'clin-soft', w: 1.2 })).join('') +
        S.daire(186, 58, 4.5, { renk: i === 1 ? 'accent' : 'warn', dolgu: i === 1 ? 'accent' : 'warn-soft', w: 1.4 }) +
        P(S, tub, 'basic', null, 8) + P(S, tub, 'basic-soft', null, 4) + P(S, hedef, 'accent', null, 4.5) +
        P(S, 'M300 254 C307 263 309 269 300 274 C291 269 293 263 300 254Z', 'basic', tutulum ? 'basic-soft' : 'accent', 1.4) +
        S.akis(tubPts, t, { renk: 'basic', n: tutulum ? 2 : 8, hiz: tutulum ? .12 : .3, r: 3 }) +
        S.t(152, 34, 'Arteriola aferente', { c: 'k' }) + S.t(214, 132, 'Proximal', { a: 'end', c: 'k' }) +
        S.t(238, 190, 'Henle', { a: 'end', c: 'k' }) + S.t(288, 64, 'Distal', midk) + S.t(294, 244, 'Túbulo colector', { a: 'end', c: 'k' }) +
        S.t(62, 60, 'Suprarrenal', { a: 'end', c: 'k m' });
      if (tutulum && i !== 5) B += [[226, 82], [240, 112], [292, 86]].map(([x, y]) => S.ok([ [x, y], [x - 16, y + 10] ], { renk: 'accent', w: 2 })).join('');
      // İdrar Na⁺ ölçeği: <1 … >100 mEq/L (logaritmik) [[K7 s. 2162]]
      const nx = v => 20 + Math.log10(v) * 60;
      B += S.t(20, 254, 'Na⁺ urinario (mEq/L)', bk) + S.cizgi([ [20, 268], [140, 268] ], { renk: 'line', w: 6 }) +
        S.cizgi([ [nx(10), 262], [nx(10), 274] ], { renk: 'muted', w: 1.5 }) +
        S.t(20, 290, '<1', midk) + S.t(nx(10), 290, '10', midk) + S.t(140, 290, '>100', midk);
      if (i !== 5) B += S.daire(tutulum ? nx(4) : nx(100), 268, 7, { renk: 'paper', dolgu: 'accent', w: 2 });
      B += S.rozet(222, 286, ['Na⁺ retenido', 'Na⁺ retenido', 'Na⁺ y agua excretados', 'Na⁺ excretado', 'Natriuresis', 'Agua retenida'][i], { dolgu: 'accent-soft' });
      // Sinyal yolları
      const rota = (s, e) => dar ? [s, [350, s[1]], [350, e[1]], e] : [s, [(s[0] + e[0]) / 2, 10], e];
      const kan = s => [s, a(140, 168), a(150, 125), a(180, 110), a(225, 118), a(236, 150)].concat(
        dar ? [a(236, 300), [6, 302], [6, by + 150], b(66, 150)] : [b(66, 150)], [b(116, 108), b(150, 40), b(186, 58)]);
      let yolS = '', etiket = '', ad = '';
      if (i === 0) { const r = rota(a(157, 52), b(232, 98)); yolS = S.cizgi(r, { renk: 'accent', w: 1.6, kesik: true }) + S.akis(r, t, { renk: 'accent', n: 4, r: 4 }); etiket = r; ad = 'Simpático'; }
      if (i === 1) {
        const r1 = [b(186, 58), b(140, 40), b(100, 64)], r2 = [b(100, 60), b(120, 8), b(286, 8), b(286, 78)];
        const faz = (t % 4) < 2;
        yolS = S.cizgi(r1, { renk: 'accent', w: 1.4, kesik: true }) + S.cizgi(r2, { renk: 'accent', w: 1.4, kesik: true }) +
          S.akis(faz ? r1 : r2, t, { renk: 'accent', n: 3, r: 4, hiz: .5 });
        etiket = [b(150, 22), b(230, 8)]; ad = 'Renina → Ang II → aldosterona';
      }
      if (i === 2 || i === 3) { const r = kan(i === 2 ? a(130, 196) : a(150, 250)).concat([b(216, 72), b(300, 104), b(300, 170)]); yolS = S.akis(r, t, { renk: 'accent', n: 9, r: 4, hiz: .12 }); etiket = [a(236, 140), a(236, 140)]; ad = i === 2 ? 'PNA' : 'BNP'; }
      if (i === 4) { const r = kan(a(140, 168)).concat([b(200, 64), b(216, 72)]); yolS = S.akis(r, t, { renk: 'clin', n: 10, r: 4, hiz: .16 }); etiket = [a(236, 140), a(236, 140)]; ad = 'Presión ↑'; }
      if (i === 5) { const r = rota(a(280, 88), b(300, 170)); yolS = S.cizgi(r, { renk: 'accent', w: 1.6, kesik: true }) + S.akis(r, t, { renk: 'accent', n: 4, r: 4 }); etiket = r; ad = 'ADH'; }
      const ep = S.boyunca(etiket, .5);
      const rx = dar ? Math.min(ep[0], 290) : ep[0];
      return G(ax, 0, A) + G(bx, by, B) +
        (dar ? boru(S, `M${236 + ax} 296 L${236 + ax} 302 L6 302 L6 ${by + 150} L${bx + 66} ${by + 150}`, 11) : boru(S, `M236 150 L${bx + 66} 150`, 11)) +
        yolS + S.rozet(rx + (i === 2 || i === 3 || i === 4 ? (dar ? -40 : 44) : 0), ep[1] + (i === 1 ? 0 : -4), ad, { dolgu: 'paper' });
    },
    metin: p => { const d = D.hacim[Number(p.dal)]; return `<b>${d[1]} → ${d[2]} → ${d[3]}.</b> ${d[4]}`; }
  });

  /* 2) Hacim bozukluğu ve anestezi [[K7 s. 2166]] */
  VIZ.yb01c_ameliyat = el => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 590], hareket: true, sure: 10, baslik: 'Trastorno del volumen y anestesia',
    secenek: secim('ameliyat', 'Volemia'),
    ciz: (S, t, p) => {
      const i = Number(p.dal), dar = S.dar;
      const L = dar ? [30, 0] : [10, 8], R = dar ? [30, 296] : [330, 8];
      const u = S.clamp((t - 2.5) / 3, 0, 1);   // indüksiyondan sonra ilerleme
      let sol = '', sag = '';
      if (i === 0) {
        // Sol: arteriyol kesiti, düz kas halkası gevşer; küçük kalp kasılma gücü azalır
        const r = 30 + 18 * u, cx = 92, cy = 120, n = 14;
        sol += S.t(0, 16, 'Corte arteriolar', bk) +
          `<circle cx="${cx}" cy="${cy}" r="${r + 16}" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:2"/>`;
        for (let k = 0; k < n; k++) {
          const q = k / n * 2 * Math.PI, rx = r + 8;
          sol += `<ellipse cx="${(cx + rx * Math.cos(q)).toFixed(1)}" cy="${(cy + rx * Math.sin(q)).toFixed(1)}" rx="${(7 - 2.5 * u).toFixed(1)}" ry="3" transform="rotate(${(q * 180 / Math.PI + 90).toFixed(0)} ${(cx + rx * Math.cos(q)).toFixed(1)} ${(cy + rx * Math.sin(q)).toFixed(1)})" style="fill:${S.renk('paper')};stroke:${S.renk('clin')};stroke-width:1"/>`;
        }
        sol += `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:${S.renk('paper')};stroke:${S.renk('clin')};stroke-width:1.6"/>`;
        for (let k = 0; k < 7; k++) { const q = k * 2.4 + t * .4, rr = (k % 3 + 1) / 4 * (r - 8); sol += elips(S, (cx + rr * Math.cos(q)).toFixed(1), (cy + rr * Math.sin(q)).toFixed(1), 6, 4, 'clin', 'clin-soft', 1); }
        sol += S.t(cx, cy + r + 36, u > .5 ? 'Vasodilatación' : 'Tono conservado', midk) +
          G(188, 70, kalp(S, ''), .55 + .04 * Math.sin(t * 6) * (1 - .6 * u)) + S.t(235, 170, u > .5 ? 'Inotropismo ↓' : 'Corazón', midk) +
          S.rozet(60, 232, 'Volátil', { dolgu: u > 0 ? 'clin-soft' : 'paper', renk: 'clin' }) + S.rozet(150, 232, 'Propofol', { dolgu: u > 0 ? 'clin-soft' : 'paper', renk: 'clin' }) +
          S.rozet(240, 232, 'Histamina', { dolgu: u > 0 ? 'clin-soft' : 'paper', renk: 'clin' }) +
          S.rozet(150, 262, 'Raquídea / epidural: bloqueo simpático', { dolgu: u > 0 ? 'clin-soft' : 'paper', renk: 'clin' });
        // Sağ: arter basıncı izi (şematik), indüksiyon işareti
        const x0 = 10, x1 = 290, yb = 200, T = 10;
        const tepe = (x) => { const s = (x - x0) / (x1 - x0) * T, k = S.clamp((s - 2.5) / 3, 0, 1); const ph = (s * .8) % 1;
          const dalga = g(ph, .17, .09, 1) + g(ph, .42, .07, .35) + .25 * Math.exp(-ph * 2.2);
          return yb - (55 - 32 * k) - dalga * (70 - 30 * k); };
        const ucx = x0 + (x1 - x0) * Math.min(t, T) / T, pts = [];
        for (let x = x0; x <= x1; x += 1.5) pts.push([x, tepe(x)]);
        const ix = x0 + (x1 - x0) * 2.5 / T;
        sag += S.t(0, 16, 'PA (esquema)', bk) +
          `<rect x="${x0}" y="40" width="${x1 - x0}" height="170" rx="8" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.2"/>` +
          S.cizgi([ [ix, 46], [ix, 206] ], { renk: 'clin', w: 1.5, kesik: true }) + S.t(ix + 6, 60, 'Inducción', { c: 'k', renk: 'clin' }) +
          S.cizgi(yuvarla(pts), { renk: 'crit', w: 2.4 }) + S.cizgi([ [ucx, 46], [ucx, 206] ], { renk: 'accent', w: 1.2 }) + S.daire(ucx, tepe(ucx), 5, { renk: 'paper', dolgu: 'accent', w: 1.5 }) +
          S.rozet(150, 240, 'Corregir antes la hipovolemia', { dolgu: 'ok-soft', renk: 'ok' }) +
          S.rozet(150, 270, 'Si no se puede esperar: etomidato / ketamina', { dolgu: 'paper', renk: 'ok' });
      } else {
        // Sol: alveol, interstisyel ödem, kapiller; O₂ geçişi azalır
        const e = 4 + 18 * u;
        sol += S.t(0, 16, 'Membrana alveolocapilar', bk) +
          P(S, 'M30 150 C10 110 30 50 90 40 C120 20 180 24 200 54 C250 50 274 100 250 140 Z', 'basic', 'basic-soft', 2) +
          `<rect x="24" y="${150}" width="236" height="${e}" style="fill:${S.renk('clin-soft')};stroke:none;opacity:.9"/>` +
          [40, 80, 120, 160, 200, 240].map(x => elips(S, x, 152 + e / 2, 8 + e * .25, 2 + e * .3, 'basic', 'basic-soft', .8)).join('') +
          boru(S, `M20 ${164 + e} C90 ${156 + e} 190 ${176 + e} 270 ${164 + e}`, 22) +
          S.akis([ [40, 170 + e], [150, 170 + e], [260, 170 + e] ], t, { renk: 'clin', n: 6, hiz: .25, r: 4 }) +
          S.akis([ [140, 80], [140, 168 + e] ], t, { renk: 'accent', n: u > .5 ? 1 : 3, hiz: .35 - .2 * u, r: 4 }) +
          S.akis([ [190, 70], [190, 168 + e] ], t, { renk: 'accent', n: u > .5 ? 1 : 3, hiz: .3 - .18 * u, r: 4 }) +
          S.t(140, 104, 'Alvéolo', midk) + S.t(276, 150 + e / 2 + 4, 'Edema', { a: 'end', c: 'k', renk: 'clin' }) +
          S.t(140, 214 + e, 'Capilar', midk) + S.rozet(140, 270, 'Se altera el paso de O₂', { dolgu: u > .5 ? 'crit-soft' : 'paper', renk: 'crit' });
        // Sağ: akciğerler, plevral efüzyon; organ değerlendirmesi
        const sv = 150 - 26 * u;
        sag += S.t(0, 16, 'Pulmón y pleura', bk) +
          boru(S, 'M150 30 L150 70 M150 70 L118 92 M150 70 L182 92', 10, 'basic') +
          P(S, 'M118 84 C80 70 40 110 34 170 C30 206 60 214 108 204 C126 200 132 150 128 96Z', 'basic', 'basic-soft', 2) +
          P(S, 'M182 84 C220 70 260 110 266 170 C270 206 240 214 192 204 C174 200 168 150 172 96Z', 'basic', 'basic-soft', 2) +
          P(S, `M186 ${sv} C210 ${sv + 6} 250 ${sv - 4} 262 ${sv - 10} C268 180 268 200 250 208 C230 212 200 210 186 204Z`, 'basic', 'basic', 1, ';opacity:.55') +
          S.t(226, sv + 26, 'Derrame', { a: 'middle', c: 'b k', renk: 'paper' }) +
          S.rozet(150, 240, 'Evaluar corazón · hígado · riñón', { dolgu: 'paper', renk: 'clin' }) +
          S.rozet(150, 270, 'Diurético preoperatorio', { dolgu: 'ok-soft', renk: 'ok' });
      }
      return G(L[0], L[1], sol) + G(R[0], R[1], sag);
    },
    metin: p => { const d = D.ameliyat[Number(p.dal)]; return `<b>${d[1]} → ${d[2]} → ${d[3]}.</b> ${d[4]}`; }
  });

  /* 3) Hücre zarı boyunca K⁺ kayması [[K7 s. 2166–2168]] */
  const DAGILIM = [
    { yol: 'x', K: 1, ek: ['accent', -1, 'H⁺'], deger: 4.6, ad: 'pH 0,1 ↓ → ≈ +0,6 (0,2–1,2)' },
    { yol: 'x', K: -1, ek: ['accent', 1, 'H⁺'], deger: 3.4, ad: 'pH 0,1 ↑ → ≈ −0,6 (0,2–1,2)' },
    { yol: 'p', K: -1, ek: ['basic', 1, 'Na⁺'], deger: 3.5, ad: 'sentido' },
    { yol: 's', K: 1, ek: ['basic', 1, 'H₂O'], deger: 4.6, ad: '+10 mOsm/L → ≈ +0,6' },
    { yol: 'k', K: -1, deger: 3.6, ad: 'sentido' },
    { yol: 'k', K: 1, deger: [4.3, 6], ad: '+0,3–2 mEq/L' },
    { yol: 'k', K: 1, deger: 4.4, ad: 'sentido' }
  ];
  VIZ.yb01c_dagilim = el => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [360, 420], hareket: true, baslik: 'Potasio a través de la membrana celular',
    secenek: secim('dagilim', 'Factor'),
    ciz: (S, t, p) => {
      const i = Number(p.dal), d = DAGILIM[i], W = S.w, dar = S.dar;
      const ym = 140, yz = x => ym + 6 * Math.sin(x / 60);
      let s = `<rect x="0" y="0" width="${W}" height="${ym - 14}" style="fill:${S.renk('basic-soft')};opacity:.45"/>` +
        `<rect x="0" y="${ym + 14}" width="${W}" height="${dar ? 120 : 92}" style="fill:${S.renk('clin-soft')};opacity:.45"/>` +
        S.t(12, 24, dar ? 'Extracelular · K⁺ ≈ 4 mEq/L' : 'Líquido extracelular · K⁺ ≈ 4 mEq/L', bk) +
        S.t(12, ym + (dar ? 130 : 84), dar ? 'Intracelular · K⁺ ≈ 140 mEq/L' : 'Líquido intracelular · K⁺ ≈ 140 mEq/L', bk);
      // Lipit çift tabaka: baş grupları ve kuyruklar
      for (let x = 6; x < W; x += 9) {
        const y = yz(x);
        s += S.cizgi([ [x, y - 9], [x - 1, y - 1] ], { renk: 'muted', w: 1 }) + S.cizgi([ [x, y + 9], [x + 1, y + 1] ], { renk: 'muted', w: 1 }) +
          S.daire(x, y - 10, 3.4, { renk: 'muted', dolgu: 'paper', w: 1 }) + S.daire(x, y + 10, 3.4, { renk: 'muted', dolgu: 'paper', w: 1 });
      }
      const X = { p: W * .2, x: W * .44, k: W * .64, s: W * .84 };
      const pr = (k, r, fill, sekil) => { const x = X[k], y = yz(x), on = d.yol === k;
        return G(x, y, P(S, sekil, on ? 'accent' : r, on ? 'accent-soft' : fill, on ? 2.6 : 1.6)); };
      s += pr('p', 'basic', 'basic-soft', 'M-22 -24 C-30 -10 -30 10 -22 24 C-12 32 -4 26 0 18 C4 26 12 32 22 24 C30 10 30 -10 22 -24 C12 -32 4 -26 0 -18 C-4 -26 -12 -32 -22 -24Z') +
        pr('x', 'clin', 'clin-soft', 'M-16 -22 C-24 -8 -24 8 -16 22 C-8 28 -3 22 -3 14 L-3 -14 C-3 -22 -8 -28 -16 -22Z M16 -22 C24 -8 24 8 16 22 C8 28 3 22 3 14 L3 -14 C3 -22 8 -28 16 -22Z') +
        pr('k', 'warn', 'warn-soft', 'M-13 -20 C-18 -6 -18 6 -13 20 L-5 20 L-5 -20Z M13 -20 C18 -6 18 6 13 20 L5 20 L5 -20Z') +
        pr('s', 'basic', 'basic-soft', 'M-12 -20 C-16 -6 -16 6 -12 20 L-5 20 C-7 6 -7 -6 -5 -20Z M12 -20 C16 -6 16 6 12 20 L5 20 C7 6 7 -6 5 -20Z');
      const ly = ym - 44;
      s += S.t(X.p, ly, dar ? 'Bomba' : 'Na⁺/K⁺-ATPasa', midk) + S.t(X.x, ly, 'H⁺ / K⁺', midk) + S.t(X.k, ly, 'K⁺', midk) + S.t(X.s, ly, 'Agua', midk);
      // Arka plandaki K⁺ iyonları: içte çok, dışta az
      const tohum = [0.07, .31, .53, .71, .93, .17, .42, .62, .81, .26, .48, .89];
      tohum.forEach((q, k) => { s += S.daire(q * W, ym + 38 + (k % 3) * (dar ? 26 : 16), 3.2, { renk: 'clin', dolgu: 'clin', w: 1 }); });
      [.12, .58, .96].forEach((q, k) => { s += S.daire(q * W, 48 + k * 18, 3.2, { renk: 'clin', dolgu: 'clin', w: 1 }); });
      // Hareketli iyonlar
      const x = X[d.yol], up = [ [x, ym + 70], [x, ym], [x, ym - 70] ], dn = up.slice().reverse();
      s += S.akis(d.K > 0 ? up.map(([a, b]) => [a + 5, b]) : dn.map(([a, b]) => [a + 5, b]), t, { renk: 'clin', n: 3, r: 5, hiz: .35 });
      if (d.ek) {
        const yol = (d.ek[1] > 0 ? up : dn).map(([a, b]) => [a - 7, b]);
        s += S.akis(yol, t + .7, { renk: d.ek[0], n: 3, r: d.ek[2] === 'H₂O' ? 6 : 4.5, hiz: .35 });
      }
      // Lejant
      const lx = dar ? 12 : W - 190, lyy = dar ? 50 : 24;
      s += S.daire(lx + 6, lyy + (dar ? 0 : 0) + 22, 5, { renk: 'clin', dolgu: 'clin' }) + S.t(lx + 16, lyy + 27, 'K⁺', { c: 'k' }) +
        (d.ek ? S.daire(lx + 56, lyy + 22, 5, { renk: d.ek[0], dolgu: d.ek[0] }) + S.t(lx + 66, lyy + 27, d.ek[2], { c: 'k' }) : '');
      // Plazma K⁺ ölçeği 3–6 mEq/L
      const gy = dar ? 340 : 270, g0 = 40, g1 = W - 40, gx = v => g0 + (v - 3) / 3 * (g1 - g0);
      s += S.t(g0, gy - 16, 'K⁺ plasmático (mEq/L)', bk) + S.cizgi([ [g0, gy], [g1, gy] ], { renk: 'line', w: 6 });
      [3, 4, 5, 6].forEach(v => { s += S.t(gx(v), gy + 22, String(v), midk); });
      s += S.daire(gx(4), gy, 6, { renk: 'paper', dolgu: 'muted', w: 2 });
      if (Array.isArray(d.deger)) {
        s += `<rect x="${gx(d.deger[0])}" y="${gy - 6}" width="${gx(d.deger[1]) - gx(d.deger[0])}" height="12" rx="6" style="fill:${S.renk('accent')};opacity:.55"/>`;
      } else {
        s += S.ok([ [gx(4), gy - 12], [gx(d.deger), gy - 12] ], { renk: 'accent', w: 2.4, kesik: d.ad === 'sentido' });
      }
      const ax = Array.isArray(d.deger) ? gx(5) : gx(d.deger);
      s += S.t(S.clamp(ax, 110, W - 110), gy + 48, d.ad === 'sentido' ? 'solo sentido' : d.ad, { a: 'middle', c: 'b k', renk: 'accent' });
      return s;
    },
    metin: p => { const d = D.dagilim[Number(p.dal)]; return `<b>${d[2]} → ${d[3]}.</b> ${d[4]}`; }
  });

  /* 4) Hipokaleminin kaynağı: dallanan karar akışı [[K7 s. 2169–2171]] */
  const KAYIP = [
    { ad: 'Paso a la célula', yol: ['d1', 'e1'], metin: '<b>Paso al interior de la célula.</b> El potasio entra en las células en la alcalosis aguda, en la hipotermia y durante una crisis de parálisis periódica hipopotasémica, así como por acción de la insulina o de los agonistas β₂. [[K7 s. 2170]] La relación entre la concentración plasmática y el déficit total es débil. [[K7 s. 2169]]' },
    { ad: 'K⁺ urinario < 20', yol: ['d1', 'd2', 'd3', 'e4'], metin: '<b>Pérdida extrarrenal.</b> ' + D.kayip[0][4] },
    { ad: 'K⁺ urinario > 20', yol: ['d1', 'd2', 'd3', 'e3'], metin: '<b>Pérdida renal.</b> ' + D.kayip[1][4] },
    { ad: 'Aporte bajo', yol: ['d1', 'd2', 'e2'], metin: '<b>Aporte insuficiente.</b> Como el riñón puede reducir el K⁺ urinario hasta 5–20 mEq/L, la falta de aporte por sí sola debe ser marcada. [[K7 s. 2171]] Un aporte bajo agrava la pérdida concomitante. [[K7 s. 2171]]' }
  ];
  VIZ.yb01c_kayip = el => SEKIL.sahne(el, {
    vb: [640, 360], vbDar: [360, 590], hareket: true, baslik: 'Origen de la hipopotasemia',
    secenek: { id: 'dal', ad: 'Hallazgo', liste: KAYIP.map((k, i) => ({ d: String(i), ad: k.ad })) },
    ciz: (S, t, p) => {
      const i = Number(p.dal), dar = S.dar, sec = KAYIP[i].yol;
      const N = dar ? {
        bas: [180, 24], d1: [92, 112], e1: [278, 112], d2: [92, 240], e2: [278, 240], d3: [92, 368], e3: [278, 368], e4: [92, 520]
      } : {
        bas: [320, 24], d1: [320, 100], e1: [540, 100], d2: [320, 200], e2: [100, 200], d3: [320, 300], e3: [540, 300], e4: [100, 300]
      };
      const dw = dar ? 80 : 100, dh = dar ? 46 : 36, ew = dar ? 76 : 92, eh = dar ? 44 : 34;
      const yaz = { d1: ['¿Paso a', 'la célula?'], d2: ['¿Hay', 'pérdida?'], d3: ['K⁺ urinario', '> 20 mEq/L?'] };
      const son = {
        e1: ['Distribución', 'alcalosis · insulina · β₂'], e2: ['Aporte insuficiente', 'raro por sí solo'],
        e3: ['Pérdida renal', 'diuresis · aldosterona'], e4: ['Extrarrenal', 'vómitos · SNG · diarrea']
      };
      const kenar = [
        ['bas', 'd1', ''], ['d1', 'e1', 'Sí'], ['d1', 'd2', 'No'], ['d2', 'e2', 'No'],
        ['d2', 'd3', 'Sí'], ['d3', 'e3', 'Sí'], ['d3', 'e4', 'No']
      ];
      const aktif = ['bas'].concat(sec);
      const uc = (a, b) => { // kenarın uç noktaları: düğüm kenarından çık
        const A = N[a], B = N[b], yatay = Math.abs(A[1] - B[1]) < 4;
        if (a === 'bas') return [ [B[0], A[1] + 14], [B[0], B[1] - dh] ];
        const ra = a === 'bas' ? [0, 14] : a[0] === 'd' ? [dw, dh] : [ew, eh], rb = b[0] === 'd' ? [dw, dh] : [ew, eh];
        if (yatay) { const s = Math.sign(B[0] - A[0]); return [ [A[0] + s * ra[0], A[1]], [B[0] - s * rb[0], B[1]] ]; }
        return [ [A[0], A[1] + ra[1]], [B[0], B[1] - rb[1]] ];
      };
      let s = '';
      kenar.forEach(([a, b, et]) => {
        const on = aktif.includes(a) && aktif.includes(b), [p1, p2] = uc(a, b);
        s += S.ok([p1, p2], { renk: on ? 'accent' : 'line', w: on ? 3 : 1.6 });
        if (et) s += S.t((p1[0] + p2[0]) / 2 + (p1[0] === p2[0] ? 8 : 0), (p1[1] + p2[1]) / 2 - 6, et, { a: p1[0] === p2[0] ? 'start' : 'middle', c: 'k', renk: on ? 'accent' : 'muted' });
      });
      const [bx, by] = N.bas;
      s += S.kutu(bx - (dar ? 130 : 120), by - 14, dar ? 260 : 240, 28, { yazi: 'K⁺ plasmático < 3,5 mEq/L', dolgu: 'accent-soft', renk: 'accent', r: 14 });
      ['d1', 'd2', 'd3'].forEach(k => {
        const [x, y] = N[k], on = aktif.includes(k);
        s += P(S, `M${x} ${y - dh} L${x + dw} ${y} L${x} ${y + dh} L${x - dw} ${y}Z`, on ? 'accent' : 'line', on ? 'accent-soft' : 'paper', on ? 2.4 : 1.6) +
          S.t(x, y - 3, yaz[k], { a: 'middle', c: 'b k', lh: 16 });
      });
      ['e1', 'e2', 'e3', 'e4'].forEach(k => {
        const [x, y] = N[k], on = aktif.includes(k);
        s += S.kutu(x - ew, y - eh, ew * 2, eh * 2, { dolgu: on ? 'clin-soft' : 'paper', renk: on ? 'clin' : 'line', w: on ? 2.4 : 1.4 }) +
          (dar ? S.t(x, y - 18, son[k][0], { a: 'middle', c: 'b' }) + S.t(x, y + 2, son[k][1].split(' · '), { a: 'middle', c: 'k m', lh: 17 })
          : S.t(x, y - 2, son[k][0], { a: 'middle', c: 'b' }) + S.t(x, y + 16, son[k][1], { a: 'middle', c: 'k m' }));
      });
      // Seçilen yol boyunca ilerleyen işaret
      const yolPts = [];
      aktif.slice(1).forEach((k, n) => { const [p1, p2] = uc(aktif[n], k); yolPts.push(p1, p2); });
      s += S.akis(yolPts, t, { renk: 'accent', n: 1, hiz: .22, r: 6 });
      return s;
    },
    metin: p => KAYIP[Number(p.dal)].metin
  });

  /* EKG kâğıdı ve iz */
  function kagit(S, x, y, w, h) {
    let a = '', b = '';
    for (let k = 0; k <= w; k += 8) { const c = `M${x + k} ${y}V${y + h}`; if (k % 40) a += c; else b += c; }
    for (let k = 0; k <= h; k += 8) { const c = `M${x} ${y + k}H${x + w}`; if (k % 40) a += c; else b += c; }
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${S.renk('paper')}"/>` +
      `<path d="${a}" style="stroke:${S.renk('crit')};stroke-width:.5;opacity:.18"/><path d="${b}" style="stroke:${S.renk('crit')};stroke-width:.9;opacity:.32"/>`;
  }
  function iz(f, x0, y0, w, amp, vuru) {
    const pts = [], n = Math.round(w / 1.5);
    for (let k = 0; k <= n; k++) { const u = k / n * vuru; pts.push([x0 + k / n * w, y0 - f(u % 1) * amp]); }
    return yuvarla(pts);
  }
  function seritler(S, t, liste, sec, f, not) {
    const dar = S.dar, W = S.w, n = liste.length, ust = dar ? 6 : 6, h = dar ? 104 : 74, ara = dar ? 30 : 6;
    const sx = dar ? 8 : 112, sw = W - sx - 8, vuru = dar ? 1.15 : 2;
    let s = '';
    liste.forEach((ad, k) => {
      const y = ust + k * (h + ara) + (dar ? 24 : 0), on = k === sec, amp = h * .5, y0 = y + h * .58;
      const pts = iz(x => f(k, x), sx, y0, sw, amp, vuru);
      let c = kagit(S, sx, y, sw, h) + S.cizgi(pts, { renk: 'ink', w: on ? 2.4 : 1.6 });
      if (on) {
        const q = pts[Math.floor(((t * .28) % 1) * (pts.length - 1))];
        c += S.daire(q[0], q[1], 5, { renk: 'paper', dolgu: 'accent', w: 1.5 }) + not(S, k, x => sx + x * sw / vuru, v => y0 - v * amp, y, h);
      }
      s += op(on ? 1 : .42, c) + (dar ? S.t(sx, y - 8, ad, { c: on ? 'b' : 'm' }) : S.t(sx - 10, y + h / 2 + 5, ad, { a: 'end', c: on ? 'b' : 'm' }));
      if (on) s += `<rect x="${sx - 2}" y="${y - 2}" width="${sw + 4}" height="${h + 4}" rx="4" style="fill:none;stroke:${S.renk('accent')};stroke-width:2"/>`;
    });
    return s;
  }
  const isaret = (S, x, y, yazi) => S.t(x, y, yazi, { a: 'middle', c: 'b k', renk: 'accent' });
  const ayrac = (S, x1, x2, y, yazi) => S.cizgi([ [x1, y - 4], [x1, y + 4] ], { renk: 'accent', w: 1.5 }) + S.cizgi([ [x1, y], [x2, y] ], { renk: 'accent', w: 1.5 }) +
    S.cizgi([ [x2, y - 4], [x2, y + 4] ], { renk: 'accent', w: 1.5 }) + S.t((x1 + x2) / 2, y + 14, yazi, { a: 'middle', c: 'b k', renk: 'accent' });

  /* 5) Hipokalemide EKG: 3,9 / 2,7 / 1,3 mEq/L [[K7 s. 2172–2173]] */
  const HQ = [.30, .33, .36];
  const hipoK = (i, x) => { const q = HQ[i];
    return g(x, .13, .024, [.10, .14, .19][i]) - g(x, q - .02, .008, .10) + g(x, q, .009, 1) - g(x, q + .022, .009, .30) -
      g(x, q + .12, .05, [0, .07, .13][i]) + g(x, q + .27, .045, [.30, .11, .04][i]) + g(x, q + .45, .04, [.05, .20, .34][i]); };
  VIZ.yb01c_dusukekg = el => SEKIL.sahne(el, {
    vb: [640, 240], vbDar: [360, 430], hareket: true, baslik: 'ECG en hipopotasemia',
    secenek: secim('dusukekg', 'K⁺ plasmático'),
    ciz: (S, t, p) => seritler(S, t, D.dusukekg.map(d => 'K⁺ ' + d[0]), Number(p.dal), hipoK, (S, i, X, Y, y, h) => {
      const q = HQ[i];
      return isaret(S, X(.13), Y(hipoK(i, .13)) - 8, 'P') + isaret(S, X(q + .27), [.30, .11, .04][i] < 0 ? Y(-.13) + 18 : Y(hipoK(i, q + .27)) - 8, 'T') +
        isaret(S, X(q + .45), Y(hipoK(i, q + .45)) - 8, 'U') + ayrac(S, X(.11), X(q - .03), Y(0) + 12, 'PR') +
        (i ? S.t(X(q + .12), Y(-.2) + 4, 'ST ↓', { a: 'middle', c: 'b k', renk: 'accent' }) : '');
    }),
    metin: p => { const d = D.dusukekg[Number(p.dal)]; return `<b>${d[0]}: ${d[1]}.</b> ${d[2]}`; }
  });

  /* 6) Hiperkalemide EKG ilerleyişi [[K7 s. 2178–2179]] */
  const hiperK = (i, x) => {
    if (i === 3) return .5 * Math.sin(2 * Math.PI * (2 * x - .1));
    if (i === 0) { const q = .30; return g(x, .13, .022, .12) - g(x, q - .018, .007, .1) + g(x, q, .008, 1) - g(x, q + .02, .008, .25) + g(x, q + .2, .028, .82); }
    if (i === 1) { const q = .40; return g(x, .12, .03, .08) - g(x, q - .035, .012, .12) + g(x, q, .018, .85) - g(x, q + .04, .016, .3) + g(x, q + .25, .035, .7); }
    const q = .38; return g(x, q, .028, .45) - g(x, q + .06, .025, .25) - g(x, q + .15, .04, .1) + g(x, q + .30, .045, .45);
  };
  VIZ.yb01c_yuksekekg = el => SEKIL.sahne(el, {
    vb: [640, 326], vbDar: [360, 560], hareket: true, baslik: 'ECG en hiperpotasemia',
    secenek: secim('yuksekekg', 'Hallazgo ECG'),
    ciz: (S, t, p) => seritler(S, t, D.yuksekekg.map((d, k) => (k + 1) + ' · ' + d[0]), Number(p.dal), hiperK, (S, i, X, Y, y, h) => {
      if (i === 0) return isaret(S, X(.50) + 26, Y(.82) + 6, 'T picuda') + ayrac(S, X(.282), X(.53), y + h - 14, 'QT corto');
      if (i === 1) return ayrac(S, X(.36), X(.445), y + h - 14, 'QRS ancho') + ayrac(S, X(.09), X(.36), y + 12, 'PR largo');
      if (i === 2) return `<circle cx="${X(.13)}" cy="${Y(0)}" r="13" style="fill:none;stroke:${S.renk('accent')};stroke-width:1.6;stroke-dasharray:3 3"/>` +
        isaret(S, X(.13), Y(0) - 18, 'Sin P') + isaret(S, X(.38) + 26, Y(.45) + 4, 'R ↓') + isaret(S, X(.53), Y(-.1) + 18, 'ST ↓');
      return isaret(S, X(.5), y + 16, 'Onda sinusoidal → FV / asistolia');
    }),
    metin: p => { const d = D.yuksekekg[Number(p.dal)]; return `<b>${d[1]}.</b> ${d[2]}`; }
  });

  /* 7) Hiperkalemide potasyumun kaynağı [[K7 s. 2175–2178]] */
  VIZ.yb01c_yuksek = el => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [360, 520], hareket: true, baslik: 'Origen de la hiperpotasemia',
    secenek: secim('yuksek', 'Mecanismo'),
    ciz: (S, t, p) => {
      const i = Number(p.dal), dar = S.dar, W = S.w;
      const L = dar ? { vy: 250, tup: [40, 46], tor: [250, 26], kas: [20, 300, .8], bob: [200, 262, .7], gy: 488 }
        : { vy: 160, tup: [74, 24], tor: [520, 8], kas: [36, 198, 1], bob: [430, 168, .62], gy: 290 };
      const vy = L.vy, aktif = k => k === i;
      let s = boru(S, `M10 ${vy} L${W - 10} ${vy}`, 28) + S.akis([ [14, vy], [W - 14, vy] ], t, { renk: 'clin', n: 9, hiz: .08, r: 4 }) +
        S.t(dar ? 16 : W / 2, vy - 22, 'Plasma (intravascular)', { a: dar ? 'start' : 'middle', c: 'b k', renk: 'clin' });
      // Örnek tüpü: eritrositler, hemolizde K⁺ salınımı (vücut dışı)
      const [tx, ty] = L.tup, tupAc = aktif(0);
      let tup = `<rect x="-18" y="-14" width="76" height="132" rx="10" style="fill:none;stroke:${S.renk(tupAc ? 'accent' : 'line')};stroke-width:1.4;stroke-dasharray:5 4"/>` +
        P(S, 'M4 18 L4 92 C4 110 36 110 36 92 L36 18Z', 'muted', 'paper', 1.6) +
        P(S, 'M5 40 L5 92 C5 108 35 108 35 92 L35 40Z', 'clin', 'clin-soft', 1) +
        `<rect x="0" y="4" width="40" height="16" rx="4" style="fill:${S.renk('crit')};stroke:none;opacity:.8"/>`;
      [[13, 54], [27, 62], [15, 74], [26, 84], [18, 94]].forEach(([x, y], k) => {
        tup += tupAc && k % 2 ? P(S, `M${x - 6} ${y} C${x - 5} ${y - 5} ${x + 5} ${y - 5} ${x + 6} ${y}`, 'clin', null, 1.2, ';stroke-dasharray:2 2') : elips(S, x, y, 6.5, 4, 'clin', 'paper', 1.2);
      });
      if (tupAc) tup += S.akis([ [20, 90], [20, 48] ], t, { renk: 'warn', n: 4, r: 3.4, hiz: .4 });
      s += G(tx, ty, tup) + S.t(tx + 20, ty - 22, 'Tubo de muestra', midk);
      if (tupAc) s += S.rozet(tx + (dar ? 100 : 150), ty + 60, 'K⁺ medido ↑', { dolgu: 'warn-soft', renk: 'warn' });
      // Beklemiş kan torbası
      const [bx, by] = L.tor, torAc = aktif(3);
      s += G(bx, by, P(S, 'M6 14 C6 6 12 2 20 2 L50 2 C58 2 64 6 64 14 L64 84 C64 96 56 102 44 102 L26 102 C14 102 6 96 6 84Z', torAc ? 'accent' : 'clin', 'paper', torAc ? 2.4 : 1.6) +
        P(S, 'M8 34 L62 34 L62 84 C62 94 56 100 44 100 L26 100 C14 100 8 94 8 84Z', 'clin', 'clin-soft', 0) +
        `<circle cx="35" cy="10" r="3" style="fill:${S.renk('paper')};stroke:${S.renk('clin')}"/>` + P(S, 'M30 102 L30 112 L40 112 L40 102', 'clin', 'clin-soft', 1.4)) +
        S.cizgi([ [bx + 35, by + 112], [bx + 35, vy - 14] ], { renk: 'clin', w: 3 }) +
        S.t(bx - 8, by + 44, 'Sangre almacenada', { a: 'end', c: 'k' }) +
        (torAc ? S.akis([ [bx + 35, by + 60], [bx + 35, vy - 4] ], t, { renk: 'warn', n: 4, r: 3.4, hiz: .45 }) + S.t(bx - 8, by + 64, '21 días → 30 mEq/L', { a: 'end', c: 'b k', renk: 'accent' }) : '');
      // Kas lifleri
      const [kx, ky, kk] = L.kas, kasAc = aktif(1);
      let kas = '';
      [0, 22, 44].forEach((y, k) => {
        kas += P(S, `M10 ${y + 4} C40 ${y - 2} 150 ${y - 2} 180 ${y + 4} C190 ${y + 10} 188 ${y + 18} 178 ${y + 20} C140 ${y + 24} 40 ${y + 24} 12 ${y + 20} C${kasAc && k === 1 ? '2 ' + (y + 16) + ' 16 ' + (y + 12) + ' 4' : '2 ' + (y + 18) + ' 2 ' + (y + 8) + ' 10'} ${y + 4}Z`, kasAc ? 'accent' : 'clin', 'clin-soft', kasAc ? 2 : 1.4);
        for (let x = 24; x < 172; x += 9) kas += S.cizgi([ [x, y + 5], [x, y + 18] ], { renk: 'clin', w: .8, soluk: true });
      });
      s += G(kx, ky, kas, kk) + S.t(kx, ky + 66 * kk + 14, 'Daño muscular/tisular', { c: 'k' });
      if (kasAc) s += S.akis([ [kx + 95 * kk, ky], [kx + 95 * kk, vy + 6] ], t, { renk: 'warn', n: 4, r: 3.4, hiz: .45 });
      // Böbrek ve adrenal: atılım kusuru, aldosteron yetersizliği
      const [rx, ry, rk] = L.bob, bobAc = aktif(2) || aktif(4);
      s += S.cizgi([ [rx + 30 * rk, vy + 12], [rx + 30 * rk, ry + 150 * rk], [rx + 62 * rk, ry + 150 * rk] ], { renk: 'clin', w: 6 }) +
        G(rx, ry, bobrek(S, { adrenal: aktif(4) }), rk) +
        S.t(rx + 140 * rk, ry + 120 * rk, 'Riñón', { c: 'k' }) + S.t(rx + 118 * rk, ry + 60 * rk, 'Suprarrenal', { c: 'k m' });
      if (bobAc) {
        const kx2 = rx + 88 * rk, ky2 = ry + 150 * rk;
        s += S.akis([ [rx + 62 * rk, ky2], [kx2, ky2] ], t, { renk: 'warn', n: 1, r: 3.4, hiz: .15 }) +
          S.cizgi([ [kx2 + 30 * rk, ky2 - 12], [kx2 + 54 * rk, ky2 + 12] ], { renk: 'crit', w: 3 }) + S.cizgi([ [kx2 + 30 * rk, ky2 + 12], [kx2 + 54 * rk, ky2 - 12] ], { renk: 'crit', w: 3 }) +
          S.t(rx + 128 * rk, ry + 186 * rk + 8, aktif(4) ? 'Respuesta de aldosterona ↓' : 'K⁺ urinario ↓', { a: 'middle', c: 'b k', renk: 'crit' });
        if (aktif(4)) s += S.akis([ [rx + 92 * rk, ry + 66 * rk], [rx + 104 * rk, ry + 120 * rk] ], t, { renk: 'warn', n: 1, r: 3, hiz: .2 });
      }
      // Plazma K⁺ ölçeği: >5,5 mEq/L hiperkalemi
      const g0 = dar ? 40 : 240, g1 = dar ? 300 : 400, gy = L.gy, gx = v => g0 + (v - 3) / 4 * (g1 - g0);
      s += `<rect x="${gx(5.5)}" y="${gy - 7}" width="${gx(7) - gx(5.5)}" height="14" rx="7" style="fill:${S.renk('crit-soft')}"/>` +
        S.cizgi([ [g0, gy], [g1, gy] ], { renk: 'line', w: 4 }) + S.cizgi([ [gx(5.5), gy - 10], [gx(5.5), gy + 10] ], { renk: 'crit', w: 2 }) +
        S.t(gx(5.5), gy + 26, '5,5', midk) + S.t(g0, gy - 14, 'K⁺ plasmático', bk);
      const u = (t % 6) / 6, hasta = i === 0 ? 4.4 : 4.4 + 1.9 * u;
      s += S.daire(gx(hasta), gy, 7, { renk: 'paper', dolgu: 'clin', w: 2 });
      if (i === 0) s += S.daire(gx(6.3), gy, 7, { renk: 'paper', dolgu: 'warn', w: 2 }) + S.t(gx(6.3), gy + 26, 'tubo', { a: 'middle', c: 'k', renk: 'warn' }) + S.t(gx(4.4), gy + 26, 'paciente', { a: 'middle', c: 'k', renk: 'clin' });
      s += S.daire(g1 + 22, gy, 5, { renk: 'warn', dolgu: 'warn' }) + S.t(g1 + 32, gy + 5, 'K⁺', { c: 'k' });
      return s;
    },
    metin: p => { const d = D.yuksek[Number(p.dal)]; return `<b>${d[1]} → ${d[2]} → ${d[3]}.</b> ${d[4]}`; }
  });

  /* 8) Acil hiperkalemi tedavisinin üç hedefi ve başlangıç zamanı [[K7 s. 2179–2180]] */
  const ACIL = [
    { panel: 0, doz: 'Gluconato cálcico 10% 5–10 mL · CaCl₂ 10% 3–5 mL', zaman: 0.04, zad: 'rápido, breve' },
    { panel: 1, doz: '10 U de insulina + 30–50 g de glucosa IV', zaman: 0.62, zad: '≤ 1 h' },
    { panel: 2, doz: 'Diurético de asa', zaman: null },
    { panel: 2, doz: 'Diálisis', zaman: null },
    { panel: 1, doz: 'Bicarbonato sódico IV', zaman: 0.36, zad: '15 min' },
    { panel: 1, doz: 'Infusión de adrenalina a dosis bajas', zaman: 0.1, zad: 'rápido' }
  ];
  VIZ.yb01c_acil = el => SEKIL.sahne(el, {
    vb: [640, 360], vbDar: [360, 660], hareket: true, baslik: 'Objetivos del tratamiento urgente en la hiperpotasemia',
    secenek: secim('acil', 'Objetivo'),
    ciz: (S, t, p) => {
      const i = Number(p.dal), a = ACIL[i], dar = S.dar, W = S.w;
      const yer = dar ? [ [100, 50, .84], [100, 214, .84], [100, 378, .84] ] : [ [12, 44, 1], [224, 44, 1], [436, 44, 1] ];
      const baslik = ['Corazón', 'Paso a la célula', 'Eliminación de K⁺'];
      let s = S.rozet(W / 2, 18, a.doz, { dolgu: 'accent-soft' });
      yer.forEach(([x, y, k], n) => {
        const on = a.panel === n;
        let c = `<rect x="0" y="0" width="190" height="186" rx="12" style="fill:${S.renk(on ? 'accent-soft' : 'paper')};stroke:${S.renk(on ? 'accent' : 'line')};stroke-width:${on ? 2.2 : 1.2};opacity:${on ? .55 : 1}"/>` +
          S.t(95, 22, baslik[n], mid);
        if (n === 0) {
          c += G(18, 30, kalp(S, on ? 'v' : ''), .92);
          if (on) c += S.akis([ [8, 110], [60, 110], [98, 120] ], t, { renk: 'basic', n: 4, r: 4.5, hiz: .45 }) + S.t(14, 100, 'Ca²⁺', { c: 'b k', renk: 'basic' });
        }
        if (n === 1) {
          c += P(S, 'M40 70 C50 44 120 40 150 60 C176 78 172 132 148 152 C120 174 56 170 40 146 C26 124 30 92 40 70Z', 'clin', 'clin-soft', 2) +
            elips(S, 112, 112, 20, 15, 'clin', 'paper', 1.4) + elips(S, 112, 112, 7, 5, 'clin', 'clin-soft', 1);
          [[66, 96], [80, 138], [138, 82], [70, 120]].forEach(([x, y]) => { c += S.daire(x, y, 3.2, { renk: 'warn', dolgu: 'warn', w: 1 }); });
          if (on) c += S.akis([ [6, 60], [52, 86], [78, 106] ], t, { renk: 'warn', n: 3, r: 4.2, hiz: .4 }) + S.akis([ [186, 168], [140, 140], [120, 130] ], t + .5, { renk: 'warn', n: 3, r: 4.2, hiz: .4 }) +
            S.t(150, 182, 'Entra K⁺', { a: 'middle', c: 'b k', renk: 'warn' });
        }
        if (n === 2) {
          if (i === 3) {
            // Diyalizör: kartuş, kan girişi/çıkışı, diyalizat
            c += `<rect x="70" y="40" width="50" height="120" rx="14" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:2"/>`;
            for (let x = 80; x <= 110; x += 6) c += S.cizgi([ [x, 50], [x, 150] ], { renk: 'clin', w: 1.4 });
            c += boru(S, 'M95 40 L95 30 L30 30 L30 60', 8) + boru(S, 'M95 160 L95 172 L30 172 L30 140', 8) +
              P(S, 'M120 70 L160 70 M120 130 L160 130', 'basic', null, 5) +
              S.akis([ [118, 130], [160, 130] ], t, { renk: 'warn', n: 3, r: 4, hiz: .4 }) + S.t(150, 120, 'Dializado', { a: 'middle', c: 'k' });
          } else {
            c += G(10, 26, bobrek(S), .62) + S.cizgi([ [10 + 64 * .62, 26 + 150 * .62], [70, 150], [118, 168] ], { renk: 'basic', w: 4 }) +
              P(S, 'M140 150 C150 162 152 170 140 176 C128 170 130 162 140 150Z', 'basic', 'basic-soft', 1.4);
            if (on) c += S.akis([ [52, 120], [70, 150], [118, 168], [134, 166] ], t, { renk: 'warn', n: 3, r: 4.2, hiz: .4 }) + S.t(150, 138, 'Orina', { a: 'middle', c: 'k' });
          }
          if (on) c += S.t(95, 178 + (i === 3 ? 0 : 0), 'K⁺ total ↓', { a: 'middle', c: 'b k', renk: 'accent' });
        }
        s += G(x, y, op(on ? 1 : .55, c), k);
      });
      // Başlangıç zamanı ekseni (sıra ölçeği, doğrusal değil)
      const ty = dar ? 590 : 290, t0 = dar ? 20 : 60, t1 = W - (dar ? 20 : 60), tx = v => t0 + v * (t1 - t0);
      s += S.t(t0, ty - 34, 'Inicio de acción', bk) + S.ok([ [t0, ty], [t1, ty] ], { renk: 'line', w: 3 });
      [[0, 'minutos'], [.36, '15 min'], [.62, '1 h'], [.9, 'horas']].forEach(([v, ad]) => { s += S.cizgi([ [tx(v), ty - 5], [tx(v), ty + 5] ], { renk: 'muted', w: 1.5 }) + S.t(tx(v), ty + 22, ad, { a: v ? 'middle' : 'start', c: 'k m' }); });
      s += S.daire(tx(.9), ty, 6, { renk: 'crit', dolgu: 'crit-soft', w: 1.6 }) + S.t(tx(.9), ty + 42, dar ? 'SPS / patiromer' : 'SPS / patiromer: sin uso urgente', { a: dar ? 'end' : 'middle', c: 'k', renk: 'crit' });
      if (a.zaman != null) s += S.daire(tx(a.zaman), ty, 8, { renk: 'paper', dolgu: 'accent', w: 2 }) + S.t(tx(a.zaman), ty - 12, a.zad, { a: a.zaman < .1 ? 'start' : 'middle', c: 'b k', renk: 'accent' });
      return s;
    },
    metin: p => { const d = D.acil[Number(p.dal)]; return `<b>${d[1]} → ${d[2]} → ${d[3]}.</b> ${d[4]}`; }
  });

  VIZ.yb01c_hacim_res = el => SEKIL.cizim(el, {
    baslik: 'Localizaciones anatómicas de la señal de volumen',
    gorunumler: [{ ad: 'Zonas anatómicas', resim: '../img/yogun/01c-hacim-anatomi.webp', en: 1024, boy: 1024,
      noktalar: [
        { ad: 'Seno carotídeo', x: 430, y: 122, metin: 'El cambio de presión regula la actividad simpática y la secreción no osmótica de ADH. [[K7 s. 2163]]' },
        { ad: 'Aurícula derecha', x: 444, y: 496, metin: 'Cuando la aurícula se distiende, se libera el péptido natriurético auricular (PNA). [[K7 s. 2163]]' },
        { ad: 'Aurícula izquierda', x: 578, y: 471, metin: 'Cuando se estimulan los receptores de distensión, disminuye el tono simpático renal. [[K7 s. 2164]]' },
        { ad: 'Ventrículos', x: 589, y: 579, metin: 'Cuando aumentan el volumen y la presión ventriculares, se libera BNP. [[K7 s. 2163–2164]]' },
        { ad: 'Corteza renal', x: 299, y: 903, metin: 'El cambio de presión en la arteriola aferente regula la secreción de renina a través del aparato yuxtaglomerular. [[K7 s. 2163]]' },
        { ad: 'Suprarrenal', x: 644, y: 753, metin: 'La angiotensina II aumenta la secreción de aldosterona. La aldosterona incrementa la reabsorción de sodio en la nefrona distal. [[K7 s. 2163]]' }
      ]
    }]
  });

  VIZ.yb01c_acil_res = el => SEKIL.cizim(el, {
    baslik: 'Tratamiento de la hiperpotasemia a pie de cama',
    gorunumler: [{ ad: 'A pie de cama', resim: '../img/yogun/01c-acil-basucu.webp', en: 1024, boy: 683,
      noktalar: [
        { ad: 'Ampollas de calcio', x: 168, y: 496, metin: 'El calcio reduce los efectos cardiacos de la hiperpotasemia de forma rápida y breve. [[K7 s. 2179]]' },
        { ad: 'Insulina y glucosa', x: 307, y: 189, metin: 'Administradas juntas, aumentan el paso del potasio al interior de la célula. [[K7 s. 2179]]' },
        { ad: 'Bicarbonato sódico', x: 446, y: 468, metin: 'Cuando coexiste acidosis metabólica, aumenta el paso del potasio al interior de la célula. [[K7 s. 2179]]' },
        { ad: 'Infusión de adrenalina', x: 636, y: 477, metin: 'En la hiperpotasemia aguda por transfusión masiva, la adrenalina a dosis bajas puede aumentar la captación celular de potasio y aporta soporte inotrópico. [[K7 s. 2180]]' },
        { ad: 'Diurético de asa', x: 863, y: 558, metin: 'Si la función renal es suficiente, aumenta la excreción urinaria de potasio. [[K7 s. 2180]]' },
        { ad: 'Máquina de hemodiálisis', x: 927, y: 205, metin: 'En el paciente con función renal alterada, el tratamiento definitivo para eliminar potasio de forma urgente es la diálisis. [[K7 s. 2180]]' }
      ]
    }]
  });

  VIZ.yb01c_damar = el => SEKIL.cizim(el, {
    baslik: 'Accesos vasculares para la reposición de potasio',
    giris: 'Elija el acceso vascular y compare la velocidad indicada y los requisitos de monitorización de esa vía. [[K7 s. 2174]]',
    gorunumler: [{ ad: 'Catéteres', resim: '../img/yogun/01c-damar.webp', en: 1024, boy: 342,
      noktalar: D.damar.map(([ad, metin], i) => ({ ad, metin, x: 153, y: i ? 257 : 100 }))
    }, { ad: 'Paciente', resim: '../img/yogun/01c-damar-hasta.webp', en: 1024, boy: 683,
      noktalar: [
        { ad: 'Cánula periférica', x: 493, y: 559, metin: 'Por la irritación venosa, el límite máximo de la reposición periférica de potasio es de 8 mEq/h. [[K7 s. 2174]]' },
        { ad: 'Catéter venoso central', x: 282, y: 329, metin: 'La reposición de potasio a 10–20 mEq/h exige un acceso central y una monitorización estrecha del ECG. [[K7 s. 2174]]' },
        { ad: 'Bomba de infusión', x: 94, y: 162, metin: 'La velocidad de la infusión de potasio se ajusta según el acceso vascular elegido. [[K7 s. 2174]]' },
        { ad: 'Monitor de ECG', x: 845, y: 196, metin: 'Durante la reposición central rápida se vigila de cerca el ritmo. [[K7 s. 2174]]' }
      ]
    }]
  });
})();
