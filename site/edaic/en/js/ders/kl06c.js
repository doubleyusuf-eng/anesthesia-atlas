(function () {
  'use strict';
  const VIZ = window.VIZ;
  const D = () => (typeof KL06C_SEKIL !== 'undefined' ? KL06C_SEKIL : {});

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'none')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.da ? ';stroke-dasharray:' + o.da : ''}"/>`;
  const E = (S, cx, cy, rx, ry, o = {}) => `<ellipse cx="${S.f(cx)}" cy="${S.f(cy)}" rx="${S.f(rx)}" ry="${S.f(ry)}"${o.r ? ` transform="rotate(${o.r} ${S.f(cx)} ${S.f(cy)})"` : ''} style="fill:${S.renk(o.f || 'paper')};stroke:${S.renk(o.s || 'ink')};stroke-width:${o.w ?? 1.4};opacity:${o.op ?? 1}"/>`;
  const G = (x, y, k, ic) => `<g transform="translate(${x} ${y}) scale(${k})">${ic}</g>`;
  const boru = (S, d, dis, ic, w, op = 1) => P(S, d, { s: dis, w, op }) + P(S, d, { s: ic, w: w - 4, op });
  const d = (pts) => 'M' + pts.map((p) => p[0] + ' ' + p[1]).join('L');
  const dalga = (t, T) => 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / T); // 0..1 solunum döngüsü

  /* Lejant: [renk, yazı, tip('n' nokta | 'c' çizgi | 'a' alan)] */
  function lejant(S, x, y, ogeler, lh) {
    lh = lh || (S.dar ? 25 : 23);
    return ogeler.map(([r, yazi, tip], i) => {
      const yy = y + i * lh;
      const isaret = tip === 'c' ? S.cizgi([ [x, yy - 5], [x + 18, yy - 5] ], { renk: r, w: 4 })
        : tip === 'a' ? `<rect x="${x}" y="${yy - 12}" width="18" height="13" rx="3" style="fill:${S.renk(r + '-soft')};stroke:${S.renk(r)};stroke-width:1.3"/>`
        : S.daire(x + 9, yy - 5, 5.5, { dolgu: r, renk: 'paper', w: 1.2 });
      return isaret + S.t(x + 26, yy, yazi, { c: 'k' });
    }).join('');
  }

  /* ---------- önden hava yolu ağacı ve akciğerler (yerel 300 × 280) ---------- */
  const AKC_SAG = 'M98 40 C66 48 38 104 28 172 C22 216 30 246 48 252 C84 248 116 242 136 234 C142 200 140 152 130 120 C122 82 112 46 98 40 Z';
  const AKC_SOL = 'M202 40 C234 48 262 104 272 172 C278 216 270 246 252 252 C228 250 204 246 186 240 C178 228 172 212 180 202 C188 192 180 182 170 172 C164 142 176 92 202 40 Z';
  const DALLAR = [ ['M150 -24 L150 110', 30], ['M150 110 L96 158', 20], ['M150 110 L212 166', 18],
    ['M96 158 L72 120', 10], ['M96 158 L82 218', 10], ['M90 170 L58 184', 9], ['M212 166 L236 124', 10], ['M212 166 L230 222', 10] ];
  function agac(S, o = {}) {
    let s = P(S, AKC_SAG, { f: (o.sag || 'basic') + '-soft', s: o.sag || 'basic', w: o.sagW || 1.4, op: o.sagOp ?? 0.9 })
      + P(S, AKC_SOL, { f: (o.sol || 'basic') + '-soft', s: o.sol || 'basic', w: o.solW || 1.4, op: o.solOp ?? 0.9 });
    s += DALLAR.map(([yol, w]) => P(S, yol, { s: 'basic', w })).join('');
    s += DALLAR.map(([yol, w]) => P(S, yol, { s: 'paper', w: w - 4 })).join('');
    for (let y = -16; y < 104; y += 10) s += P(S, `M137 ${y} Q150 ${y + 4} 163 ${y}`, { s: 'basic', w: 1.2, op: 0.55 });
    return s;
  }
  const YOL_SOL = [ [150, -36], [150, 110], [212, 166], [228, 212] ];
  const YOL_SAG = [ [150, -36], [150, 110], [96, 158], [78, 206] ];
  const BRONS_SOL = [ [152, -36], [152, 104], [193, 149], [212, 166], [228, 212] ];
  const TRAK_SAG = [ [147, -36], [147, 92], [150, 110], [96, 158], [78, 206] ];
  /* sol tarafa yerleşen çift lümenli tüp (ÇLT) */
  function clt(S, o = {}) {
    const op = o.soluk ? 0.3 : 1, kt = o.kt ?? 1, kb = o.kb ?? 1;
    const gov = 'M150 -40 L150 92', br = 'M150 92 L152 104 L193 149';
    return P(S, gov, { s: 'clin', w: 16, op }) + P(S, br, { s: 'clin', w: 11, op })
      + P(S, gov, { s: 'clin-soft', w: 11, op }) + P(S, br, { s: 'clin-soft', w: 6, op })
      + P(S, 'M150 -40 L150 90', { s: 'clin', w: 1.2, op })
      + E(S, 150, 62, 8 + 10 * kt, 4 + 3.5 * kt, { f: 'accent-soft', s: 'accent', op: op * (kt > 0.05 ? 1 : 0.4) })
      + E(S, 184, 141, 6 + 6 * kb, 3.5 + 2.5 * kb, { r: 42, f: 'accent-soft', s: 'accent', op: op * (kb > 0.05 ? 1 : 0.4) });
  }
  /* tek lümenli trakeal tüp */
  function tek(S, o = {}) {
    const op = o.soluk ? 0.3 : 1, gov = `M150 -40 L150 ${o.uc || 84}`;
    return P(S, gov, { s: 'clin', w: 17, op }) + P(S, gov, { s: 'clin-soft', w: 12, op })
      + E(S, 150, (o.uc || 84) - 16, 18, 7, { f: 'accent-soft', s: 'accent', op });
  }
  /* tutulum lekeleri (elips içinde altın açı dağılımı) */
  function leke(S, cx, cy, rx, ry, n, r, renk, op) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const u = Math.sqrt((i + 0.5) / n), a = i * 2.39996;
      s += `<circle cx="${S.f(cx + rx * u * Math.cos(a))}" cy="${S.f(cy + ry * u * Math.sin(a))}" r="${r}" style="fill:${S.renk(renk)};opacity:${op}"/>`;
    }
    return s;
  }
  /* önden ağaç yerleşimi: geniş ekranda sağda lejant, dar ekranda altta */
  const agacVb = (n) => (dar) => (dar ? [360, 352 + n * 25] : [640, 330]);
  const agacKonum = (S) => ({ ox: S.dar ? 30 : 40, oy: 46, lx: S.dar ? 22 : 384, ly: S.dar ? 352 : 64 });
  const akcAd = (S, K) => S.t(K.ox + 80, K.oy + 278, 'Right lung', { a: 'middle', c: 'k m' }) + S.t(K.ox + 226, K.oy + 278, 'Left lung', { a: 'middle', c: 'k m' });

  /* ---------- 1) Masif hemoptizi ---------- */
  VIZ.kl06c_kanama = (el) => SEKIL.sahne(el, {
    baslik: 'Airway in massive haemoptysis', vb: agacVb(4), hareket: true, sure: 20,
    secenek: { id: 'd', ad: 'Airway status', liste: [ { d: 'sp', ad: 'Awake, breathing spontaneously' }, { d: 'hsi', ad: 'Not intubated' }, { d: 'clt', ad: 'Double-lumen tube' }, { d: 'bl', ad: 'Blocker in place' } ] },
    ciz(S, t, p) {
      const K = agacKonum(S);
      let ic = agac(S, {});
      ic += P(S, 'M58 194 C64 182 84 184 88 196 C92 210 78 220 66 216 C56 212 54 202 58 194 Z', { f: 'crit-soft', s: 'crit', w: 1.6 })
        + leke(S, 72, 200, 22, 18, 9, 2.6, 'crit', 0.7);
      let lj = [];
      if (p.d === 'sp') {
        ic += S.akis(YOL_SOL, t, { renk: 'accent', n: 4, hiz: 0.25, r: 4 }) + S.akis(YOL_SAG, t, { renk: 'accent', n: 3, hiz: 0.25, r: 4 })
          + S.akis([ [70, 204], [90, 168], [96, 158], [150, 110], [212, 166], [226, 206] ], t, { renk: 'crit', n: 5, hiz: 0.12, r: 4 });
        lj = [ ['accent', '100% O₂, uninterrupted'], ['crit', 'Blood/clot → risk of asphyxia'], ['muted', 'No sedatives', 'c'], ['crit', 'Bleeding source', 'a'] ];
      } else if (p.d === 'hsi') {
        ic += P(S, 'M182 -40 C184 20 186 70 190 128', { s: 'warn', w: 13, op: 0.5, da: '4 4' })
          + S.akis([ [182, -36], [186, 60], [190, 126] ], t, { renk: 'crit', n: 4, hiz: 0.3, r: 3.6 })
          + tek(S) + S.akis([ [150, -36], [150, 84], [150, 110], [212, 166], [228, 212] ], t, { renk: 'accent', n: 4, hiz: 0.3, r: 4 });
        lj = [ ['warn', 'Oesophagus: swallowed blood', 'c'], ['crit', 'Full stomach assumed'], ['clin', 'Rapid sequence induction, tube', 'c'], ['accent', 'Cuff seals the airway', 'a'] ];
      } else if (p.d === 'clt') {
        ic += clt(S) + S.akis(BRONS_SOL, t, { renk: 'accent', n: 5, hiz: 0.28, r: 4 })
          + S.akis([ [70, 204], [90, 168], [96, 158], [147, 112], [147, 92], [147, -36] ], t, { renk: 'crit', n: 4, hiz: 0.22, r: 3.6 });
        lj = [ ['clin', 'Double-lumen tube', 'c'], ['accent', 'Healthy lung is ventilated'], ['crit', 'Bleeding side suctioned separately'], ['accent', 'Bronchial cuff isolates the lungs', 'a'] ];
      } else {
        ic += tek(S, { uc: 84 }) + P(S, 'M156 -40 L156 84 L150 110 L114 142', { s: 'warn', w: 3 })
          + E(S, 116, 140, 10, 6.5, { r: -42, f: 'warn-soft', s: 'warn', w: 1.6 })
          + S.akis([ [150, -36], [150, 84], [150, 110], [212, 166], [228, 212] ], t, { renk: 'accent', n: 4, hiz: 0.28, r: 4 })
          + S.akis([ [70, 204], [88, 172], [106, 150] ], t, { renk: 'crit', n: 3, hiz: 0.25, r: 3.6 });
        lj = [ ['warn', 'Bronchial blocker, balloon', 'c'], ['clin', 'Single lumen, ID ≥ 8 mm', 'c'], ['crit', 'Blood stays distal to the balloon'], ['accent', 'Opposite lung is ventilated'] ];
      }
      return G(K.ox, K.oy, 1, ic) + akcAd(S, K) + lejant(S, K.lx, K.ly, lj);
    },
    metin(p) {
      const k = D().kanama || [];
      if (p.d === 'sp') return k[0] && k[0][3];
      if (p.d === 'hsi') return k[1] && k[1][3];
      if (p.d === 'clt') return 'A double-lumen bronchial tube protects the healthy lung from blood and allows the two lungs to be suctioned separately. [[K7 s. 1051]] The patient has often swallowed a significant amount of blood. [[K7 s. 1051]]';
      return (k[2] && k[2][3]) + ' If a double-lumen tube cannot be placed or its narrow lumens block, a bronchial blocker can be used with a single-lumen tube of internal diameter at least 8 mm. [[K7 s. 1051]]';
    }
  });

  /* ---------- 2) Kist ve bül: önden toraks ---------- */
  const TORAKS = 'M58 30 C30 60 12 140 14 252 L286 252 C288 140 270 60 242 30';
  VIZ.kl06c_bul = (el) => SEKIL.sahne(el, {
    baslik: 'Bulla, positive pressure and rupture', vb: agacVb(4), hareket: true, sure: 24,
    secenek: { id: 'a', ad: 'Clinical situation', liste: [ { d: '0', ad: 'Induction' }, { d: '1', ad: 'Gas exchange' }, { d: '2', ad: 'Sudden deterioration' } ] },
    ciz(S, t, p) {
      const K = agacKonum(S), a = +p.a, nefes = dalga(t, 4);
      let ic = P(S, TORAKS, { s: 'muted', w: 3 });
      for (let i = 0; i < 5; i++) {
        const y = 58 + i * 38;
        ic += P(S, `M136 ${y} C96 ${y - 12} 44 ${y} 22 ${y + 34}`, { s: 'muted', w: 2, op: 0.3 }) + P(S, `M164 ${y} C204 ${y - 12} 256 ${y} 278 ${y + 34}`, { s: 'muted', w: 2, op: 0.3 });
      }
      const kay = a === 2 ? -26 : 0;
      if (a === 2) ic += P(S, 'M150 34 L240 34 C268 64 284 140 282 250 L168 250 Z', { f: 'accent-soft', s: 'accent', w: 1, op: 0.75 });
      const solK = a === 2 ? 0.55 : 1 + 0.03 * nefes * (a === 0 ? 1 : 1.4);
      const sagK = 1 + 0.03 * nefes;
      ic += `<g transform="translate(150 140) scale(${S.f(sagK)}) translate(-150 -140)">${P(S, AKC_SAG, { f: 'basic-soft', s: 'basic', w: 1.4, op: 0.9 })}</g>`;
      ic += `<g transform="translate(196 132) scale(${solK.toFixed(3)}) translate(-196 -132)">${P(S, AKC_SOL, { f: 'basic-soft', s: 'basic', w: 1.4, op: 0.9 })}`;
      const r = a === 0 ? 30 : a === 1 ? 32 + 6 * ((t % 12) / 12) + 3 * nefes : 0;
      if (a < 2) ic += E(S, 228, 100, r, r * 0.92, { f: 'paper', s: 'basic', w: 1.2 }) + E(S, 228, 100, r - 4, r * 0.92 - 4, { f: 'accent-soft', s: 'none', op: 0.5 });
      ic += '</g>';
      ic += `<g transform="translate(${kay} 0)">${P(S, 'M140 150 C120 170 118 222 150 238 C180 250 222 236 226 206 C230 178 200 150 170 150 Z', { f: 'crit-soft', s: 'crit', w: 1.4, op: 0.85 })}</g>`;
      ic += boru(S, 'M150 -24 L150 110', 'basic', 'paper', 26) + boru(S, 'M150 110 L100 156', 'basic', 'paper', 16) + boru(S, 'M150 110 L204 160', 'basic', 'paper', 15);
      if (a === 0) ic += S.akis([ [150, -30], [150, 110], [96, 160] ], t, { renk: 'accent', n: 3, hiz: 0.25 }) + S.akis([ [150, -30], [150, 110], [204, 160], [212, 200] ], t, { renk: 'accent', n: 3, hiz: 0.25 });
      if (a === 1) ic += S.akis([ [150, -30], [150, 110], [204, 160], [214, 130], [228, 100] ], t, { renk: 'accent', n: 5, hiz: 0.3 })
        + S.akis([ [150, -30], [150, 110], [96, 160] ], t, { renk: 'accent', n: 3, hiz: 0.3 });
      if (a === 2) {
        ic += P(S, 'M214 92 l8 10 l-6 6 l10 8', { s: 'crit', w: 2.4 })
          + boru(S, 'M330 210 L292 196 L250 168', 'clin', 'clin-soft', 10)
          + S.akis([ [232, 120], [250, 168], [292, 196], [330, 210] ], t, { renk: 'accent', n: 4, hiz: 0.5, r: 3.6 });
      }
      let lj;
      if (a === 0) lj = [ ['basic', 'Bulla: like a one-way valve', 'a'], ['accent', 'Preserve spontaneous breathing'], ['muted', 'Until isolation/chest drain', 'c'], ['crit', 'N₂O contraindicated', 'c'] ];
      else if (a === 1) lj = [ ['accent', 'Gas enters the bulla, dead space ↑'], ['basic', 'The bulla may gradually enlarge', 'a'], ['muted', 'Assisted ventilation needed', 'c'], ['crit', 'Aim: avoid excessive hypercapnia', 'c'] ];
      else lj = [ ['accent', 'Air in the pleural space, lung collapses', 'a'], ['crit', 'Sudden hypotension, BP ↓', 'a'], ['crit', 'Bronchospasm, peak pressure ↑', 'c'], ['clin', 'Immediate chest drain', 'c'] ];
      return G(K.ox, K.oy, 1, ic) + akcAd(S, K) + lejant(S, K.lx, K.ly, lj);
    },
    metin(p) { const b = (D().bul || [])[+p.a]; return b && b[3] + (p.a === '0' ? ' Nitrous oxide is contraindicated because it can enlarge the air space and cause rupture. [[K7 s. 1052]]' : ''); }
  });

  /* ---------- 3) Apse ve fistülde izolasyon ---------- */
  VIZ.kl06c_izolasyon = (el) => SEKIL.sahne(el, {
    baslik: 'Lung isolation in abscess and fistula', vb: agacVb(4), hareket: true, sure: 20,
    secenek: { id: 'd', ad: 'Situation', liste: [ { d: 'a0', ad: 'Abscess · no lung isolation' }, { d: 'a1', ad: 'Abscess · DLT' }, { d: 'f0', ad: 'Fistula · no lung isolation' }, { d: 'f1', ad: 'Fistula · DLT' } ] },
    ciz(S, t, p) {
      const K = agacKonum(S), apse = p.d[0] === 'a', ayrik = p.d[1] === '1';
      let ic = '';
      if (!apse) ic += `<g transform="translate(84 150) scale(1.13) translate(-84 -150)">${P(S, AKC_SAG, { f: 'accent-soft', s: 'accent', w: 1, op: 0.8 })}</g>`;
      ic += agac(S, { sag: apse ? 'warn' : 'basic', sagOp: apse ? 0.8 : 0.75 });
      if (apse) ic += P(S, 'M62 100 C64 82 96 80 102 98 C108 118 92 132 76 130 C62 128 60 114 62 100 Z', { f: 'paper', s: 'warn', w: 2 })
        + P(S, 'M62 112 C76 114 92 114 104 110 C102 124 92 132 76 130 C64 128 62 120 62 112 Z', { f: 'warn', s: 'none', op: 0.55 });
      else ic += P(S, 'M58 184 l-8 4 l3 6 l-10 4', { s: 'crit', w: 2.4 });
      if (ayrik) ic += clt(S) + S.akis(BRONS_SOL, t, { renk: 'accent', n: 5, hiz: 0.28, r: 4 });
      else ic += tek(S);
      if (apse && !ayrik) ic += S.akis([ [84, 118], [96, 158], [150, 110], [212, 166], [228, 210] ], t, { renk: 'warn', n: 5, hiz: 0.14, r: 4 })
        + S.akis([ [150, -36], [150, 84], [150, 110], [212, 166], [228, 212] ], t, { renk: 'accent', n: 3, hiz: 0.28, r: 4 });
      if (apse && ayrik) ic += S.akis([ [84, 118], [92, 150], [96, 158], [147, 112], [147, 92], [147, -36] ], t, { renk: 'warn', n: 4, hiz: 0.22, r: 3.6 });
      if (!apse && !ayrik) ic += S.akis([ [150, -36], [150, 84], [150, 110], [96, 158], [90, 170], [58, 184], [30, 200] ], t, { renk: 'accent', n: 6, hiz: 0.35, r: 4 })
        + S.akis([ [150, -36], [150, 84], [150, 110], [212, 166], [228, 212] ], t, { renk: 'accent', n: 2, hiz: 0.28, r: 4 })
        + boru(S, 'M26 214 L-24 232', 'clin', 'clin-soft', 9) + S.akis([ [34, 208], [-24, 232] ], t, { renk: 'accent', n: 3, hiz: 0.6, r: 3.4 });
      let lj;
      if (p.d === 'a0') lj = [ ['warn', 'Abscess cavity, pus', 'a'], ['warn', 'Contents spill into the healthy lung'], ['clin', 'Single-lumen tube: does not isolate the lungs', 'c'], ['accent', 'Ventilation'] ];
      else if (p.d === 'a1') lj = [ ['clin', 'DLT: both cuffs inflated immediately', 'c'], ['accent', 'Bronchial cuff seals', 'a'], ['warn', 'Diseased side suctioned frequently'], ['accent', 'Healthy lung is ventilated'] ];
      else if (p.d === 'f0') lj = [ ['accent', 'Gas escapes into the pleural space through the fistula'], ['accent', 'Air in the pleural space', 'a'], ['crit', 'Risk of tension pneumothorax', 'c'], ['clin', 'Drainage via a chest drain', 'c'] ];
      else lj = [ ['clin', 'DLT isolates the fistula', 'c'], ['accent', 'One-lung ventilation'], ['accent', 'Leak is excluded', 'a'], ['muted', 'Early extubation after repair', 'c'] ];
      return G(K.ox, K.oy, 1, ic) + akcAd(S, K) + lejant(S, K.lx, K.ly, lj);
    },
    metin(p) {
      const z = D().izolasyon || [];
      if (p.d === 'a1') return z[0] && z[0][3];
      if (p.d === 'f1') return z[1] && z[1][3];
      if (p.d === 'a0') return 'If the two lungs are not separated, infected contents may spill into the healthy lung, so isolation is needed. [[K7 s. 1052]] At induction the diseased lung is down. [[K7 s. 1052]]';
      return 'Because of the large air leak, effective positive-pressure ventilation may become difficult and tension pneumothorax may develop. [[K7 s. 1052]] If there is an empyema, the opposite lung may also be contaminated. [[K7 s. 1052]]';
    }
  });

  /* ---------- yandan trakea (yerel 600 × 140; üst = ön duvar) ---------- */
  function yatay(dar, ymin, ymax) {
    const k = dar ? 0.56 : 1, ox = dar ? 14 : 22;
    const oy = 14 + 2 * 24 - ymin * k;
    return { k, ox, oy, h: oy + ymax * k + 22 + 2 * 24, M: (x, y) => [ox + x * k, oy + y * k],
      ustY: (r) => oy + ymin * k - 14 - 24 * r, altY: (r) => oy + ymax * k + 26 + 24 * r };
  }
  /* etiket: yerel nokta → üst/alt satır */
  function et(S, L, x, y, yer, satir, yazi, renk) {
    const [gx, gy] = L.M(x, y), ty = yer === 'u' ? L.ustY(satir) : L.altY(satir);
    const a = gx < 100 ? 'start' : gx > S.w - 100 ? 'end' : 'middle';
    const tx = a === 'start' ? Math.max(6, gx - 10) : a === 'end' ? Math.min(S.w - 6, gx + 10) : gx;
    return S.cizgi([ [gx, gy], [gx, yer === 'u' ? ty + 6 : ty - 16] ], { renk: 'muted', w: 1 }) + S.daire(gx, gy, 2.6, { dolgu: 'ink', renk: 'paper', w: 0.8 })
      + S.t(tx, ty, yazi, { a, c: 'k' + (renk ? ' b' : ''), renk });
  }
  /* trakea duvarı; dar: darlıktaki lümen (px, normal 48); kes: [x1,x2] çıkarılan segment; dikis: 0 yok, 1 arka, 2 tam */
  function trakea(S, o = {}) {
    const dar = o.dar ?? 48, dd = (48 - dar) / 2;
    const ust = (x1, x2) => (o.darlik && x1 < 270 && x2 > 350)
      ? `M${x1} 46 L270 46 C290 46 296 ${46 + dd} 310 ${46 + dd} C324 ${46 + dd} 330 46 350 46 L${x2} 46`
      : `M${x1} 46 L${x2} 46`;
    const alt = (x1, x2) => (o.darlik && x1 < 270 && x2 > 350)
      ? `M${x1} 94 L270 94 C290 94 296 ${94 - dd} 310 ${94 - dd} C324 ${94 - dd} 330 94 350 94 L${x2} 94`
      : `M${x1} 94 L${x2} 94`;
    const parcalar = o.kes ? [ [110, o.kes[0]], [o.kes[1], 540] ] : [ [110, 540] ];
    let s = P(S, 'M0 22 C44 24 78 34 106 46 M0 118 C44 116 78 106 106 94', { s: 'basic', w: 3 });
    s += P(S, 'M0 22 C44 24 78 34 106 46 L106 94 C78 106 44 116 0 118 Z', { f: 'basic-soft', op: 0.55 });
    s += P(S, 'M540 46 L600 12 M540 94 L600 128 M600 52 L560 70 L600 88', { s: 'basic', w: 3 })
      + P(S, 'M540 46 L600 12 L600 52 L560 70 L600 88 L600 128 L540 94 Z', { f: 'basic-soft', op: 0.55 });
    for (const [x1, x2] of parcalar) {
      s += `<rect x="${x1}" y="38" width="${x2 - x1}" height="64" style="fill:${S.renk('basic-soft')};opacity:0.55"/>`;
      for (let x = x1 + 8; x < x2 - 4; x += 20) s += `<rect x="${x}" y="36" width="9" height="10" rx="3" style="fill:${S.renk('paper')};stroke:${S.renk('basic')};stroke-width:1.1;opacity:0.9"/><rect x="${x}" y="94" width="9" height="10" rx="3" style="fill:${S.renk('paper')};stroke:${S.renk('basic')};stroke-width:1.1;opacity:0.9"/>`;
      s += P(S, ust(x1, x2), { s: 'basic', w: 3 }) + P(S, alt(x1, x2), { s: 'basic', w: 3 });
      if (o.kes) s += P(S, `M${x1} 38 L${x1} 102 M${x2} 38 L${x2} 102`, { s: 'basic', w: 2, op: 0.7 });
    }
    if (o.darlik && !o.kes) s += P(S, `M270 46 C290 46 296 ${46 + dd} 310 ${46 + dd} C324 ${46 + dd} 330 46 350 46 Z M270 94 C290 94 296 ${94 - dd} 310 ${94 - dd} C324 ${94 - dd} 330 94 350 94 Z`, { f: 'crit-soft', s: 'crit', w: 1.4 });
    if (o.hayalet) s += P(S, `M${o.kes[0]} 46 L${o.kes[1]} 46 M${o.kes[0]} 94 L${o.kes[1]} 94`, { s: 'crit', w: 1.4, da: '4 4', op: 0.6 })
      + P(S, `M${o.kes[0] + 8} 46 C${o.kes[0] + 20} 46 ${o.kes[0] + 30} 62 ${(o.kes[0] + o.kes[1]) / 2} 62 C${o.kes[1] - 30} 62 ${o.kes[1] - 20} 46 ${o.kes[1] - 8} 46 Z`, { f: 'crit-soft', s: 'crit', w: 1, op: 0.45 });
    if (o.dikis) {
      const x = o.dikisX || 310;
      for (const y of (o.dikis === 2 ? [46, 94] : [94])) for (let k = -1; k <= 1; k++) s += P(S, `M${x - 5} ${y - 4 + k * 0} l10 8 M${x + 5} ${y - 4} l-10 8`, { s: 'ink', w: 1.4 });
    }
    s += P(S, 'M104 46 L116 64 L120 46 Z M104 94 L116 76 L120 94 Z', { f: 'line', s: 'muted', w: 1.2 });
    return s;
  }
  /* oral tüp (yatay): uc = x; kaf 0..1 */
  function tupY(S, uc, kaf = 1, o = {}) {
    const g = `M-20 70 L${uc} 70`, op = o.soluk ? 0.3 : 1;
    return P(S, g, { s: 'clin', w: o.w || 22, op }) + P(S, g, { s: 'clin-soft', w: (o.w || 22) - 6, op })
      + (kaf > 0.03 ? E(S, uc - 24, 70, 14, 11 + 13 * kaf, { f: 'accent-soft', s: 'accent', op }) : '');
  }

  /* ---------- 4) Ağır trakeal darlıkta indüksiyon ---------- */
  VIZ.kl06c_trakea = (el) => {
    const yer = (dar) => yatay(dar, 0, 140);
    const ad = ['100% O₂ + sevoflurane', 'Spontaneous breathing'];
    const kaz = (i, t) => (i === 0 ? 16 : i === 1 ? 16 + 18 * S0.clamp(((t % 6) - 1) / 3, 0, 1) : 34);
    const S0 = { clamp: (v, a, b) => Math.max(a, Math.min(b, v)) };
    return SEKIL.adim(el, {
      baslik: 'Induction in severe tracheal stenosis', vb: (dar) => [dar ? 360 : 640, yer(dar).h], hareket: true, oto: false,
      adimlar: (D().trakea || []).map((a, i) => ({ ad: a[0], metin: a[3], ciz: (S, t) => {
        const L = yer(S.dar), dl = kaz(i, t);
        let ic = trakea(S, { darlik: true, dar: dl });
        let et2 = '';
        if (i === 0) {
          ic += P(S, 'M-24 14 C2 14 14 40 16 70 C14 100 2 126 -24 126', { f: 'paper', s: 'muted', w: 2.4 })
            + S.akis([ [-10, 70], [110, 70], [300, 70], [540, 70], [596, 30] ], t, { renk: 'accent', n: 8, hiz: 0.1, r: 4 });
          et2 = et(S, L, 6, 30, 'u', 0, ad[0], 'accent') + et(S, L, 310, 46 + (48 - dl) / 2, 'u', 1, 'Severe stenosis') + et(S, L, 470, 94, 'a', 0, ad[1]) + et(S, L, 160, 94, 'a', 1, 'No muscle relaxant', 'crit');
        } else if (i === 1) {
          ic += P(S, 'M-30 70 L268 70', { s: 'muted', w: 32 }) + P(S, 'M-30 70 L268 70', { s: 'paper', w: 25 }) + P(S, 'M-30 70 L268 70', { s: 'muted', w: 1, op: 0.4, da: '3 7' })
            + S.akis([ [-20, 70], [268, 70], [540, 70] ], t, { renk: 'accent', n: 5, hiz: 0.12, r: 3.6 });
          et2 = et(S, L, 60, 55, 'u', 0, 'Deep anaesthesia → laryngoscopy') + et(S, L, 200, 55, 'u', 1, 'Rigid bronchoscope', 'ink') + et(S, L, 310, 94 - (48 - dl) / 2, 'a', 0, 'Assessment, dilatation') + et(S, L, 470, 94, 'a', 1, 'IV lidocaine 1–2 mg/kg');
        } else {
          ic += tupY(S, 430, 1, { w: 20 }) + S.akis([ [-20, 70], [430, 70], [540, 70], [596, 26] ], t, { renk: 'accent', n: 7, hiz: 0.25, r: 3.6 });
          et2 = et(S, L, 380, 52, 'u', 0, 'Thin tube beyond the stenosis', 'clin') + et(S, L, 310, 70, 'a', 0, 'Dilated stenosis') + et(S, L, 120, 82, 'a', 1, 'Cuff distal if possible');
        }
        return G(L.ox, L.oy, L.k, ic) + et2;
      } }))
    });
  };

  /* ---------- 5) Yüksek trakeal lezyonda ventilasyon yolu ---------- */
  const SPIRAL = (S, g, op = 1) => P(S, g, { s: 'accent', w: 22, op }) + P(S, g, { s: 'accent-soft', w: 17, op }) + P(S, g, { s: 'accent', w: 17, op: 0.55 * op, da: '2 7' });
  VIZ.kl06c_anastomoz = (el) => {
    const yer = (dar) => yatay(dar, -80, 140);
    return SEKIL.adim(el, {
      baslik: 'Change of ventilation route', vb: (dar) => [dar ? 360 : 640, yer(dar).h], hareket: true, oto: false,
      adimlar: (D().anastomoz || []).map((a, i) => ({ ad: a[0], metin: a[3], ciz: (S, t) => {
        const L = yer(S.dar);
        let ic = '', e = '';
        if (i === 0) {
          const g = 'M312 -80 C312 10 322 70 370 70 L430 70';
          ic += trakea(S, { kes: [264, 356], hayalet: true }) + tupY(S, 226) + SPIRAL(S, g) + E(S, 410, 70, 12, 22, { f: 'accent-soft', s: 'accent' })
            + S.akis([ [312, -80], [312, 0], [324, 50], [350, 68], [430, 70], [540, 70], [596, 30] ], t, { renk: 'accent', n: 7, hiz: 0.2, r: 3.6 });
          e = et(S, L, 312, -70, 'u', 0, 'Sterile armoured tube → anaesthetist', 'accent') + et(S, L, 190, 46, 'u', 1, 'Proximal trachea')
            + et(S, L, 150, 94, 'a', 0, 'Oral tube: above the lesion', 'clin') + et(S, L, 470, 94, 'a', 1, 'Distal trachea');
        } else if (i === 1) {
          const cik = Math.min(1, (t % 6) / 3);
          ic += trakea(S, { kes: [304, 316], dikis: 1, dikisX: 310 }) + SPIRAL(S, `M312 ${-80 - 60 * cik} C312 ${10 - 60 * cik} 322 ${70 - 60 * cik} 370 ${70 - 60 * cik}`, 0.3 * (1 - cik) + 0.05)
            + tupY(S, 432) + S.akis([ [-20, 70], [432, 70], [540, 70], [596, 30] ], t, { renk: 'accent', n: 7, hiz: 0.22, r: 3.6 });
          e = et(S, L, 330, -40, 'u', 0, 'Armoured tube removed', 'accent') + et(S, L, 310, 94, 'a', 0, 'Posterior wall sutured')
            + et(S, L, 410, 46, 'u', 1, 'Oral tube beyond the suture line', 'clin');
        } else {
          const u = Math.min(1, (t % 8) / 4), uc = S.lerp(432, -40, u);
          ic += trakea(S, { kes: [306, 314], dikis: 2, dikisX: 310 }) + (uc > -30 ? tupY(S, uc, Math.max(0, 1 - u * 3)) : '')
            + (u >= 1 ? S.akis([ [0, 70], [540, 70], [596, 30] ], t, { renk: 'accent', n: 6, hiz: 0.18, r: 3.6, ters: Math.floor(t / 2) % 2 === 1 }) : '');
          e = et(S, L, 310, 46, 'u', 1, 'Anastomosis complete') + et(S, L, 120, 70, 'u', 0, 'Tube removed: spontaneous breathing', 'clin')
            + et(S, L, 470, 94, 'a', 0, 'Neck flexion 24–48 h', 'crit');
        }
        return G(L.ox, L.oy, L.k, ic) + S.t(L.M(560, -60)[0], L.M(560, -60)[1], 'anterior (field)', { a: 'end', c: 'k m' }) + e;
      } }))
    });
  };

  /* ---------- 6) Yüksek frekanslı jet ventilasyonu ---------- */
  VIZ.kl06c_jet = (el) => {
    const yer = (dar) => yatay(dar, 0, 140);
    return SEKIL.adim(el, {
      baslik: 'Catheter and cuff in jet ventilation', vb: (dar) => [dar ? 360 : 640, yer(dar).h], hareket: true, oto: false,
      adimlar: (D().jet || []).map((a, i) => ({ ad: a[0], metin: a[3], ciz: (S, t) => {
        const L = yer(S.dar);
        const kaf = i === 0 ? 1 : i === 1 ? Math.max(0, 1 - t / 1.5) : 0;
        const kucU = i === 2 ? 520 : 470;
        let ic = trakea(S, i === 2 ? { kes: [270, 350] } : { darlik: true, dar: 14 }) + tupY(S, 230, kaf);
        ic += P(S, `M-20 64 L${kucU} 64`, { s: 'warn', w: 5 }) + P(S, `M-20 64 L${kucU} 64`, { s: 'paper', w: 1.4, op: 0.7 });
        if (i > 0) ic += S.akis([ [-20, 64], [kucU, 64] ], t, { renk: 'warn', n: 10, hiz: 1.1, r: 3 })
          + S.akis([ [kucU, 64], [560, 64], [598, 24] ], t, { renk: 'accent', n: 4, hiz: 0.9, r: 3 }) + S.akis([ [kucU, 74], [560, 76], [598, 118] ], t, { renk: 'accent', n: 4, hiz: 0.9, r: 3 });
        let e;
        if (i === 0) e = et(S, L, 450, 64, 'u', 0, 'Jet catheter beyond the stenosis', 'warn') + et(S, L, 310, 94, 'a', 0, 'Stenosis') + et(S, L, 206, 82, 'a', 1, 'Tracheal tube, cuff inflated', 'clin');
        else if (i === 1) e = et(S, L, 470, 64, 'u', 0, 'High-frequency jet', 'warn') + et(S, L, 206, 70, 'a', 0, 'Cuff deflated', 'accent') + et(S, L, 310, 94, 'a', 1, 'Stenosis');
        else e = et(S, L, 310, 64, 'u', 0, 'Resection: segment removed') + et(S, L, 500, 64, 'u', 1, 'Catheter advanced distally', 'warn') + et(S, L, 430, 94, 'a', 0, 'Jet continues uninterrupted');
        return G(L.ox, L.oy, L.k, ic) + e;
      } }))
    });
  };

  /* ---------- 7) VATS: lateral dekübitte aksiyel kesit ---------- */
  VIZ.kl06c_vats = (el) => SEKIL.sahne(el, {
    baslik: 'Thoracic section in lateral decubitus', vb: (dar) => (dar ? [360, 400] : [640, 300]), hareket: true, sure: 40,
    secenek: { id: 'y', ad: 'Surgical approach', liste: [ { d: 'acik', ad: 'Open thoracotomy' }, { d: 'vats', ad: 'VATS' } ] },
    param: [ { id: 'son', ad: 'Collapse of the non-dependent lung', min: 0, max: 100, adim: 10, deger: 100, birim: '%' } ],
    ciz(S, t, p) {
      const ox = S.dar ? 0 : 10, oy = S.dar ? 20 : 26, k = S.dar ? 1 : 1;
      const c = p.son / 100, nefes = dalga(t, 4);
      const kont = 'M180 30 C270 28 340 70 342 130 C344 190 270 232 180 232 C90 232 20 190 18 130 C16 70 90 32 180 30 Z';
      let ic = P(S, kont, { f: 'paper', s: 'muted', w: 5 }) + `<g transform="translate(180 131) scale(0.93) translate(-180 -131)">${P(S, kont, { s: 'muted', w: 2, da: '10 8', op: 0.45 })}</g>`;
      ic += `<rect x="-4" y="240" width="368" height="16" rx="4" style="fill:${S.renk('line')};stroke:${S.renk('muted')};stroke-width:1.2"/>`;
      // alttaki (bağımlı) akciğer: ventile
      const altK = 1 + 0.04 * nefes;
      ic += `<g transform="translate(220 200) scale(${altK.toFixed(3)}) translate(-220 -200)">${P(S, 'M70 196 C90 214 160 226 220 226 C280 226 318 206 320 182 C320 166 300 160 280 168 C262 176 246 170 232 160 C214 150 190 158 172 176 C156 190 130 198 100 194 C88 192 76 190 70 196 Z', { f: 'basic-soft', s: 'basic', w: 1.6 })}</g>`;
      // kalp, aorta, omurga, sternum
      ic += P(S, 'M64 150 C64 120 104 110 132 124 C156 136 154 176 124 186 C96 194 64 180 64 150 Z', { f: 'crit-soft', s: 'crit', w: 1.4, op: 0.85 })
        + S.daire(284, 172, 11, { dolgu: 'crit-soft', renk: 'crit', w: 1.4 })
        + P(S, 'M282 112 C300 108 318 116 318 132 C318 148 300 154 282 150 C272 146 270 116 282 112 Z M318 132 L344 132', { f: 'line', s: 'muted', w: 2 })
        + P(S, 'M22 118 L36 118 L36 144 L22 144', { f: 'line', s: 'muted', w: 2 });
      // üstteki (ameliyat edilen) akciğer: sönme oranı
      const ust = S.lerp(1 + 0.04 * nefes, 0.42, c);
      ic += `<g transform="translate(200 126) scale(${ust.toFixed(3)}) translate(-200 -126)">${P(S, 'M58 118 C58 70 128 44 200 44 C262 44 312 70 318 108 C300 124 262 128 222 126 C202 128 194 116 178 118 C148 118 118 124 98 130 C78 134 60 130 58 118 Z', { f: 'basic-soft', s: 'basic', w: 1.6, op: S.lerp(0.95, 0.7, c) })}</g>`;
      const alan = Math.max(0, c - 0.2) / 0.8;
      if (p.y === 'acik') {
        ic += P(S, 'M150 28 L150 64 M222 30 L222 66', { s: 'muted', w: 7 }) + P(S, 'M150 28 C160 44 212 44 222 30', { f: 'paper', s: 'crit', w: 2 })
          + P(S, 'M136 22 L236 22', { s: 'muted', w: 5 });
      } else {
        const port = (x, y, ang) => `<g transform="translate(${x} ${y}) rotate(${ang})">${P(S, 'M0 -14 L0 16', { s: 'muted', w: 9 })}${P(S, 'M0 -14 L0 16', { s: 'paper', w: 4 })}</g>`;
        ic += `<path d="M186 40 L${S.f(186 - 40 * alan - 8)} ${S.f(44 + 110 * alan)} L${S.f(186 + 40 * alan + 8)} ${S.f(44 + 110 * alan)} Z" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1;opacity:0.75"/>`
          + port(110, 48, -38) + port(186, 32, 0) + port(262, 48, 38);
      }
      ic += S.akis([ [236, 128], [228, 170], [220, 206] ], t, { renk: 'accent', n: 3, hiz: 0.3, r: 3.6 });
      const sv = G(ox, oy, k, ic);
      const lj = p.y === 'acik'
        ? [ ['crit', 'Open: large incision', 'c'], ['basic', 'Collapse of the non-dependent lung is desirable', 'a'], ['basic', 'Dependent lung ventilated', 'n'] ]
        : [ ['muted', 'A few small incisions (ports)', 'c'], ['accent', 'Camera working space', 'a'], ['basic', 'One-lung ventilation: required', 'a'] ];
      return sv + (S.dar ? lejant(S, 22, 306, lj) : lejant(S, 386, 80, lj) + S.t(386, 200, 'Table: patient on their side', { c: 'k m' }) + S.t(386, 222, 'Sternum on the left, spine on the right', { c: 'k m' }));
    },
    metin(p) {
      const v = D().vats || [];
      const m = (p.y === 'acik' ? v[0] : v[1]);
      return (m ? m[3] : '') + ' In most procedures the patient is in the lateral decubitus position and the surgeon works through a few small incisions in the chest wall. [[K7 s. 1059]] The slider shows the degree of lung collapse schematically.';
    }
  });

  /* ---------- 8) Rijit bronkoskopide üç yol ---------- */
  VIZ.kl06c_bronkoskop = (el) => {
    const yer = (dar) => yatay(dar, -40, 140);
    return SEKIL.sahne(el, {
      baslik: 'Oxygen and ventilation routes in rigid bronchoscopy', vb: (dar) => [dar ? 360 : 640, yer(dar).h], hareket: true, sure: 30,
      secenek: { id: 'y', ad: 'Method', liste: [ { d: 'apne', ad: 'Apnoeic oxygenation' }, { d: 'kapali', ad: 'Side arm · window closed' }, { d: 'acik', ad: 'Side arm · window open' }, { d: 'jet', ad: 'Injector (jet)' } ] },
      ciz(S, t, p) {
        const L = yer(S.dar), y = p.y;
        let ic = trakea(S, {});
        const g = 'M10 70 L470 70';
        ic += P(S, g, { s: 'muted', w: 34 }) + P(S, g, { s: 'paper', w: 28 }) + P(S, 'M470 53 L470 87', { s: 'muted', w: 3 });
        ic += P(S, 'M-26 44 L14 44 L14 96 L-26 96 Z', { f: 'line', s: 'muted', w: 2 });
        if (y !== 'apne') ic += P(S, 'M0 44 L0 -30 L-40 -30', { s: 'muted', w: 13 }) + P(S, 'M0 44 L0 -30 L-40 -30', { s: 'paper', w: 8 });
        ic += y === 'acik' ? P(S, 'M-26 48 L-52 30', { s: 'accent', w: 5 }) : P(S, 'M-28 48 L-28 92', { s: 'accent', w: 5 });
        let e = '';
        if (y === 'apne') {
          ic += P(S, 'M-50 18 L60 22 L140 44 L460 46', { s: 'accent', w: 4 }) + S.akis([ [-50, 18], [60, 22], [140, 44], [460, 46], [540, 60], [596, 28] ], t, { renk: 'accent', n: 7, hiz: 0.18, r: 3.4 });
          e = et(S, L, 80, 24, 'u', 0, 'Thin catheter: O₂ insufflation', 'accent') + et(S, L, 300, 70, 'a', 0, 'Bronchoscope') + et(S, L, 500, 94, 'a', 1, 'Apnoea');
        } else if (y === 'kapali') {
          ic += S.akis([ [-40, -30], [0, -30], [0, 70], [470, 70], [540, 70], [596, 26] ], t, { renk: 'accent', n: 8, hiz: 0.25, r: 3.6 }) + S.akis([ [470, 74], [540, 74], [596, 118] ], t, { renk: 'accent', n: 3, hiz: 0.25, r: 3.6 });
          e = et(S, L, -20, -30, 'u', 0, 'Circuit → side arm', 'accent') + et(S, L, -28, 92, 'a', 0, 'Proximal window closed') + et(S, L, 360, 70, 'a', 1, 'Conventional ventilation');
        } else if (y === 'acik') {
          ic += P(S, 'M-70 70 L500 70', { s: 'ink', w: 2 }) + P(S, 'M496 64 L510 70 L496 76', { s: 'ink', w: 2 })
            + S.akis([ [-40, -30], [0, -30], [0, 56], [-20, 58], [-70, 40] ], t, { renk: 'accent', n: 5, hiz: 0.35, r: 3.6 });
          e = et(S, L, -40, 32, 'u', 0, 'Window open: gas escapes', 'crit') + et(S, L, 200, 70, 'a', 0, 'Suction / biopsy instrument') + et(S, L, 500, 94, 'a', 1, 'Interruption of ventilation');
        } else {
          ic += P(S, 'M-60 60 L40 62', { s: 'warn', w: 4 }) + S.akis([ [-60, 60], [40, 62], [470, 70], [540, 70], [596, 26] ], t, { renk: 'warn', n: 10, hiz: 0.9, r: 3 })
            + S.akis([ [-40, 80], [40, 76], [470, 72], [540, 74], [596, 118] ], t, { renk: 'accent', n: 4, hiz: 0.5, r: 3, });
          e = et(S, L, -40, 60, 'u', 0, 'Injector needle: jet', 'warn') + et(S, L, 300, 70, 'a', 0, 'Injector-type bronchoscope') + et(S, L, 540, 94, 'a', 1, 'Jet ventilation');
        }
        return G(L.ox, L.oy, L.k, ic) + e;
      },
      metin(p) { const b = D().bronkoskop || []; const i = { apne: 0, kapali: 1, acik: 1, jet: 2 }[p.y]; return b[i] && b[i][3]; }
    });
  };

  /* ---------- 9) Mediastinoskopi: innominat arter basısı ---------- */
  function damar(S, A, B, wf, o = {}) {
    const n = 16, dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    const sol = [], sag = [];
    for (let i = 0; i <= n; i++) { const u = i / n, w = wf(u) / 2, x = A[0] + dx * u, y = A[1] + dy * u; sol.push([x + nx * w, y + ny * w]); sag.push([x - nx * w, y - ny * w]); }
    return P(S, d(sol.concat(sag.reverse())) + 'Z', { f: o.f || 'crit-soft', s: o.s || 'crit', w: 1.6 });
  }
  const basinc = (ph) => (ph < 0.12 ? Math.sin((ph / 0.12) * Math.PI / 2) : 0.18 + 0.82 * Math.exp(-(ph - 0.12) * 4.2) + (ph > 0.34 && ph < 0.5 ? 0.09 * Math.sin(((ph - 0.34) / 0.16) * Math.PI) : 0));
  VIZ.kl06c_mediasten = (el) => SEKIL.sahne(el, {
    baslik: 'Innominate artery compression in mediastinoscopy', vb: (dar) => (dar ? [360, 650] : [640, 360]), hareket: true, sure: 60,
    secenek: { id: 'kol', ad: 'Purpose of monitoring', liste: [ { d: 'sol', ad: 'Systemic pressure: left arm' }, { d: 'sag', ad: 'Arterial compression: right hand' } ] },
    param: [ { id: 'b', ad: 'Compression of the innominate artery by the mediastinoscope', min: 0, max: 100, adim: 10, deger: 60, birim: '%' } ],
    ciz(S, t, p) {
      const b = p.b / 100, ox = S.dar ? 0 : 0, oy = S.dar ? 34 : 34;
      let ic = '';
      // trakea (arkada)
      ic += boru(S, 'M200 -20 L200 236', 'basic', 'paper', 28, 0.8) + boru(S, 'M200 236 L160 290', 'basic', 'paper', 18, 0.8) + boru(S, 'M200 236 L244 288', 'basic', 'paper', 17, 0.8);
      for (let y = -12; y < 228; y += 12) ic += P(S, `M187 ${y} Q200 ${y + 4} 213 ${y}`, { s: 'basic', w: 1.1, op: 0.5 });
      // mediastinoskop: suprasternal çentikten trakeanın önüne
      ic += P(S, 'M196 -40 L196 172', { s: 'muted', w: 15 }) + P(S, 'M196 -40 L196 172', { s: 'paper', w: 9 }) + P(S, 'M186 -40 L206 -40', { s: 'muted', w: 6 });
      // aort ve dalları (önde)
      ic += boru(S, 'M150 330 C150 268 148 196 176 162 C204 132 256 134 276 162 C290 184 292 236 292 330', 'crit', 'crit-soft', 32);
      const kes = 0.27; // trakeanın önünü çaprazladığı yer
      ic += damar(S, [222, 146], [140, 72], (u) => 18 * (1 - b * 0.78 * Math.exp(-Math.pow((u - kes) / 0.09, 2))));
      ic += boru(S, 'M140 72 C112 62 70 60 20 84', 'crit', 'crit-soft', 13) + boru(S, 'M140 72 L134 -24', 'crit', 'crit-soft', 12)
        + boru(S, 'M244 142 L240 -24', 'crit', 'crit-soft', 12) + boru(S, 'M266 150 C276 110 290 80 312 70 C328 64 346 66 360 72', 'crit', 'crit-soft', 13);
      // akım noktaları: sağ taraf basıyla azalır
      const hz = 0.35 * (1 - 0.85 * b);
      ic += S.akis([ [222, 146], [140, 72], [112, 64], [70, 62], [20, 84] ], t, { renk: 'paper', n: Math.max(1, Math.round(5 * (1 - b))), hiz: hz, r: 3.4 })
        + S.akis([ [222, 146], [140, 72], [134, -24] ], t, { renk: 'paper', n: Math.max(1, Math.round(4 * (1 - b))), hiz: hz, r: 3.4 })
        + S.akis([ [266, 150], [290, 80], [312, 70], [360, 72] ], t, { renk: 'paper', n: 5, hiz: 0.35, r: 3.4 })
        + S.akis([ [244, 142], [240, -24] ], t, { renk: 'paper', n: 4, hiz: 0.35, r: 3.4 });
      const ak = S.dar ? 0.92 : 1;
      let s = G(ox + (S.dar ? 8 : 0), oy, ak, ic);
      const M = (x, y) => [ox + (S.dar ? 8 : 0) + x * ak, oy + y * ak];
      const yaz = (x, y, ss, o) => { const q = M(x, y); return S.t(q[0], q[1], ss, o); };
      const q1 = M(124, 200), q2 = M(190, 168);
      s += yaz(4, 62, 'Right arm', { c: 'k b' }) + yaz(346, 100, 'Left arm', { c: 'k b', a: 'end' })
        + yaz(126, -30, 'Right carotid → brain', { c: 'k', a: 'end' })
        + S.cizgi([ q1, q2 ], { renk: 'muted', w: 1 }) + yaz(20, 206, 'Mediastinoscope', { c: 'k b' })
        + yaz(118, 128, 'Innominate a.', { c: 'k b', a: 'end', renk: 'crit' }) + yaz(314, 300, 'Aorta', { c: 'k m' }) + yaz(124, 252, 'Trachea', { c: 'k m', a: 'end' });
      // dalga biçimleri
      const panel = (x, y, w, h, ad, gen, secili) => {
        let pth = '';
        for (let i = 0; i <= 80; i++) { const u = i / 80, ph = (u * 2.6 + t * 1.1) % 1; pth += (i ? 'L' : 'M') + S.f(x + 8 + u * (w - 16)) + ' ' + S.f(y + h - 14 - basinc(ph) * gen * (h - 44)); }
        return S.kutu(x, y, w, h, { renk: secili ? 'accent' : 'line', dolgu: 'paper', w: secili ? 2.4 : 1.2 })
          + S.t(x + 10, y + 20, ad, { c: 'k b' }) + `<path d="${pth}" style="fill:none;stroke:${S.renk(secili ? 'accent' : 'muted')};stroke-width:2.2;stroke-linejoin:round"/>`;
      };
      const sg = 1 - 0.9 * b;
      if (S.dar) s += panel(10, 372, 340, 120, 'Left arm: systemic BP', 1, p.kol === 'sol') + panel(10, 506, 340, 120, 'Right radial / right-hand SpO₂', sg, p.kol === 'sag');
      else s += panel(392, 40, 236, 140, 'Left arm: systemic BP', 1, p.kol === 'sol') + panel(392, 196, 236, 140, 'Right radial / right-hand SpO₂', sg, p.kol === 'sag');
      return s;
    },
    metin(p) {
      const m = D().mediasten || [];
      const x = m[p.kol === 'sol' ? 0 : 1];
      return (x ? x[3] : '') + ' The degree of compression and the waveform amplitude are schematic.';
    }
  });

  /* ---------- 10) Tek taraflı lavaj ---------- */
  VIZ.kl06c_lavaj = (el) => {
    const kid = 'kl06cLv' + Math.floor(Math.random() * 1e6);
    return SEKIL.adim(el, {
      baslik: 'Unilateral bronchoalveolar lavage', vb: agacVb(3), hareket: true, oto: false,
      adimlar: (D().lavaj || []).map((a, i) => ({ ad: a[0], metin: a[3], ciz: (S, t) => {
        const K = agacKonum(S);
        let ic = agac(S, { sol: i === 0 ? 'accent' : 'basic', solW: i === 0 ? 3 : 1.4 })
          + leke(S, 84, 160, 38, 70, 26, 3, 'warn', 0.45) + leke(S, 226, 160, 34, 66, 44, 3.4, 'warn', 0.6);
        let lj;
        if (i === 0) lj = [ ['warn', 'Surfactant accumulation (both sides)'], ['accent', 'More severely affected lung first', 'a'], ['muted', 'Other side a few days later', 'c'] ];
        else if (i === 1) {
          const sis = Math.min(1, t / 1.6);
          ic += clt(S, { kt: sis, kb: sis });
          lj = [ ['clin', 'General anaesthesia + DLT', 'c'], ['accent', 'Cuffs watertight', 'a'], ['muted', 'Position is checked', 'c'] ];
        } else if (i === 2) {
          const ph = (t % 10) / 10, dolu = ph < 0.5 ? ph * 2 : (1 - ph) * 2;
          const ust = 252 - 210 * dolu;
          ic += `<defs><clipPath id="${kid}"><path d="${AKC_SOL}"/></clipPath></defs><rect x="160" y="${S.f(ust)}" width="130" height="${S.f(260 - ust)}" clip-path="url(#${kid})" style="fill:${S.renk('accent')};opacity:0.35"/>`;
          ic += clt(S);
          ic += `<rect x="268" y="-44" width="26" height="40" rx="7" style="fill:${S.renk('accent-soft')};stroke:${S.renk('accent')};stroke-width:1.4"/>`
            + P(S, 'M281 -4 L281 6 L152 6 L152 -36', { s: 'accent', w: 3 }) + P(S, 'M152 -36 L152 -44 L250 -44 L250 214', { s: 'muted', w: 3 })
            + `<rect x="236" y="214" width="28" height="30" rx="5" style="fill:${S.renk('paper')};stroke:${S.renk('muted')};stroke-width:1.4"/>`
            + `<rect x="238" y="${S.f(242 - 26 * ph)}" width="24" height="${S.f(26 * ph)}" style="fill:${S.renk('accent')};opacity:0.35"/>`;
          ic += ph < 0.5 ? S.akis([ [281, -4], [281, 6], [152, 6], [152, 104], [193, 149], [224, 200] ], t, { renk: 'accent', n: 5, hiz: 0.3, r: 3.4 })
            : S.akis([ [224, 200], [193, 149], [152, 104], [152, -44], [250, -44], [250, 230] ], t, { renk: 'accent', n: 5, hiz: 0.3, r: 3.4 });
          ic += S.akis(TRAK_SAG, t, { renk: 'ok', n: 4, hiz: 0.25, r: 3.6 });
          lj = [ ['accent', ph < 0.5 ? 'Warm normal saline is instilled' : 'Gravity drainage', 'a'], ['ok', 'Opposite lung is ventilated'], ['muted', 'Collection container below', 'c'] ];
        } else {
          const u = Math.min(1, (t % 8) / 3);
          ic += clt(S, { soluk: u > 0.5 }) + S.akis([ [224, 200], [193, 149], [152, 104], [152, -36] ], t, { renk: 'accent', n: 4, hiz: 0.35, r: 3.4 })
            + S.akis([ [78, 206], [96, 158], [147, 100], [147, -36] ], t, { renk: 'accent', n: 4, hiz: 0.35, r: 3.4 });
          if (u > 0.5) ic += tek(S, { uc: 80 });
          lj = [ ['accent', 'Both lungs suctioned'], ['clin', 'DLT → single-lumen tube', 'c'], ['muted', 'Supine position', 'c'] ];
        }
        return G(K.ox, K.oy, 1, ic) + akcAd(S, K) + lejant(S, K.lx, K.ly, lj);
      } }))
    });
  };

  /* ---------- resimli şekiller ---------- */
  function resim(el, id, ad, boy, dosya, konumlar) {
    const veri = KL06C_RESIM[id];
    return SEKIL.cizim(el, { baslik: ad, giris: veri.giris, gorunumler: [
      { ad, resim: dosya, en: 1024, boy,
        noktalar: veri.noktalar.map(([x, y, ad2, metin], i) => {
          if (konumlar) [x, y] = konumlar[i];
          return { x, y, ad: ad2, metin };
        }) }
    ] });
  }
  VIZ.kl06c_saha = (el) => resim(el, 'saha', 'Ventilation from the surgical field', 1121, '../img/klinik/06c-saha.webp');
  VIZ.kl06c_lateral = (el) => resim(el, 'lateral', 'Lateral decubitus', 683, '../img/klinik/06c-lateral.webp', [ [495, 260], [294, 295] ]);
  VIZ.kl06c_mediasten_res = (el) => resim(el, 'mediasten_res', 'Mediastinoscope and aortic arch branches', 1536, '../img/klinik/06c-mediastinoskopi.webp');
  VIZ.kl06c_boyun = (el) => resim(el, 'boyun', 'Flexion after surgery', 683, '../img/klinik/06c-boyun.webp');
})();
