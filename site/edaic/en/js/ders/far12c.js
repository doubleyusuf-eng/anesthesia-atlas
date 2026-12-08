(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, entries) => ({ id: 'kip', ad, liste: entries.map(([d, ad]) => ({ d, ad })) });
  const orta = { a: 'middle', c: 'b' };
  const yol = (S, d, renk, dolgu = 'none', w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const grup = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`;

  function zar(S, y, bosluk) {
    let out = '';
    for (let x = 14; x < S.w - 8; x += 16) {
      if (Math.abs(x - S.w / 2) < bosluk) continue;
      for (const yon of [1, -1]) {
        const h = yon === 1 ? y : y + 46;
        out += grup(x, h, `<g transform="scale(1 ${yon})">` +
          yol(S, 'M-2 4l-2 7 3 4 -2 6 M2 4l3 7 -2 4 2 5', 'basic') +
          S.daire(0, 0, 5, { renk: 'basic', dolgu: 'basic-soft' }) + '</g>');
      }
    }
    return out;
  }

  VIZ.a12c_blok = el => SEKIL.sahne(el, {
    baslik: 'Acetylcholine and relaxant competing at the α binding site',
    vb: [640, 259], vbDar: [360, 259], hareket: true, sure: 5,
    secenek: sec('Bound molecule', [ ['ilac', 'Relaxant'], ['ach', 'Acetylcholine'] ]),
    ciz(S, t, p) {
      const x = S.w / 2, ilac = p.kip === 'ilac';
      const u = Math.min(1, t / 2.2);
      const rakip = 18 * Math.sin(Math.PI * t / 5);
      const ligand = (dx, dy, buyuk) => grup(x + dx, dy,
        (buyuk ? yol(S, 'M-43 -2l6 -10 13 0 6 10 -6 10 -13 0z M-18 -2l7 -5 8 6', 'clin', 'clin-soft') :
          yol(S, 'M-23 -6l7 7 7 -6 8 5', 'basic')) +
        S.daire(0, 0, 8, { renk: buyuk ? 'clin' : 'basic', dolgu: buyuk ? 'clin-soft' : 'basic-soft' }) +
        S.t(0, 5, '+', { a: 'middle', renk: buyuk ? 'clin' : 'basic' }));
      let svg = zar(S, 150, 64);
      // The concave extracellular pocket is continuous with the membrane-spanning subunit.
      const parca = 'M-56 134Q-74 116 -64 93Q-62 83 -53 83Q-52 99 -43 99Q-32 99 -32 83Q-16 75 -9 93Q-3 105 -8 124L-15 151L-9 197Q-13 210 -25 201L-32 162L-40 198Q-47 209 -51 197L-46 153Z';
      svg += grup(x, 0, yol(S, parca, 'basic', 'basic-soft') +
        `<g transform="scale(-1 1)">${yol(S, parca, 'basic', 'basic-soft')}</g>` +
        S.t(-42, 130, 'α', orta));
      svg += ligand(-93 + 50 * u, 46 + 44 * u, ilac);
      svg += ligand(44 - rakip, 47 + rakip, !ilac);
      return svg + S.t(x - 66, 23, ilac ? 'Relaxant' : 'ACh', orta) +
        S.t(x + 52, 23, ilac ? 'ACh' : 'Relaxant', orta) +
        S.t(x, 238, 'Postjunctional muscle membrane', orta);
    },
    metin: p => (p.kip === 'ilac' ? 'When the quaternary ammonium group of the relaxant binds the α subunit, the effect of ACh is reduced.' :
      'ACh and the relaxant compete for the same binding site.') + ' [[K3 s. 191]] To detect block with a peripheral nerve stimulator, receptor occupancy must exceed 70%. [[K3 s. 192]]'
  });

  VIZ.a12c_potasyum = el => SEKIL.sahne(el, {
    baslik: 'Extracellular potassium, resting potential and block intensity',
    vb: [640, 300], vbDar: [360, 300],
    secenek: sec('Potassium status', [ ['az', 'Acute hypokalaemia'], ['cok', 'Hyperkalaemia'] ]),
    ciz(S, t, p) {
      const az = p.kip === 'az', w = S.w, x = w * .55, y = az ? 126 : 55;
      let svg = S.t(16, 26, 'Extracellular K⁺', { c: 'b' });
      for (let i = 0; i < (az ? 2 : 6); i++) {
        svg += S.t(20 + (i % 3) * w * .105, 52 + Math.floor(i / 3) * 21, 'K⁺', { renk: 'basic' });
      }
      svg += `<svg x="5" y="82" width="${w * .41}" height="60">${zar(S, 5, 0)}</svg>` +
        S.t(16, 169, 'Muscle fibre', { c: 'm' }) +
        S.t(w - 15, 26, 'Membrane potential', { a: 'end', c: 'b' }) +
        S.cizgi([ [x, 92], [w - 20, 92] ], { renk: 'muted', kesik: true }) +
        S.cizgi([ [x, 92], [x + 21, 92], [x + 40, y], [w - 20, y] ], { renk: 'basic', w: 4 }) +
        S.t(w - 15, 169, az ? 'More negative' : 'Less negative', { a: 'end', renk: 'basic' });
      for (const [i, ad] of ['Non-depolarising', 'Depolarising'].entries()) {
        const cx = w * (i ? .75 : .25), guclu = i ? !az : az;
        svg += S.t(cx, 213, ad, orta) + S.ok([ [cx, guclu ? 257 : 230], [cx, guclu ? 230 : 257] ], { renk: 'clin', w: 4 }) +
          S.t(cx, 284, guclu ? 'Block potentiated' : 'Block weakened', { a: 'middle', renk: 'clin' });
      }
      return svg;
    },
    metin: p => (p.kip === 'az' ? 'In acute hypokalaemia, the resting potential becomes more negative and non-depolarising block is potentiated.' :
      'Hyperkalaemia potentiates depolarising block and weakens non-depolarising block.') + ' [[K3 s. 194]]'
  });

  VIZ.a12c_doz = el => SEKIL.grafik(el, {
    baslik: 'Time to intubating conditions by rocuronium dose',
    vb: [640, 245], vbDar: [360, 245],
    secenek: sec('Rocuronium dose', [ ['standart', '0,6 mg/kg'], ['yuksek', '0,9–1,2 mg/kg'] ]),
    x: { min: 0, max: 126, ad: 'Time to intubating conditions (s)', adimlar: [0, 60, 100, 120] },
    y: { min: 0, max: 3, ad: '' },
    ek(S, p, X, Y) {
      const satir = (y, ad, standart) => {
        const renk = (p.kip === 'standart') === standart ? 'clin' : 'muted';
        const v = standart ? 100 : 60;
        return S.t(X(0) + 6, Y(y) - 14, ad, { renk, c: 'b' }) +
          S.cizgi([ [X(0), Y(y)], [X(v), Y(y)] ], { renk, kesik: true, w: 1.5 }) +
          (standart ? S.cizgi([ [X(100), Y(y)], [X(120), Y(y)] ], { renk, w: 9 }) :
            S.daire(X(60), Y(y), 6, { renk, dolgu: renk }));
      };
      return satir(2, '0,6 mg/kg', true) + satir(.65, '0,9–1,2 mg/kg', false);
    },
    okuma: p => p.kip === 'standart' ? 'With 0.6 mg/kg, intubating conditions are reached in 100–120 seconds. The duration of action is similar to that of vecuronium. [[K3 s. 195]]' :
      'With 0.9–1.2 mg/kg the time can fall to 60 seconds, but the duration of action of the drug is markedly prolonged. [[K3 s. 195]] At high doses the heart rate may increase. [[K3 s. 196]]'
  });

  VIZ.a12c_yikim = el => SEKIL.sahne(el, {
    baslik: 'Ester bond and the bonds changed in Hofmann elimination',
    vb: [640, 258], vbDar: [360, 258], hareket: true, sure: 5,
    secenek: sec('Breakdown pathway', [ ['ester', 'Atracurium · ester'], ['hof', 'Atracurium · Hofmann'], ['sis', 'Cisatracurium'] ]),
    ciz(S, t, p) {
      const x = S.w / 2, ester = p.kip === 'ester', u = Math.min(1, t / 2);
      const form = (x, y, label, renk) => S.t(x, y, label, { ...orta, renk });
      const bag = (x1, y1, x2, y2, renk) => S.cizgi([ [x1, y1], [x2, y2] ], { renk, w: 2.5 });
      // R groups stand for the omitted remainder of the molecule.
      const sol = ester ? 'R–C' : 'R₃N⁺';
      const sag = ester ? 'O–R′' : 'CH₂–CH₂–COOR′';
      const b = ester ? -4 : -54;
      let govde = form(b - 24, 82, sol, 'ink') + bag(b - 4, 76, b + 14, 76, 'clin') +
        S.t(b + 18, 82, sag, { c: 'b' });
      if (ester) {
        govde += form(b - 13, 49, 'O', 'ink') + bag(b - 15, 55, b - 15, 66, 'ink') + bag(b - 11, 55, b - 11, 66, 'ink');
      }
      // Follow the two sides of the highlighted bond into the product row.
      const v = Math.min(1, t / 2.8);
      const dx = u * 12;
      const iz = (sx, ex, renk) => {
        const px = S.lerp(sx, ex, v);
        const py = S.lerp(86, 164, v);
        return S.cizgi([ [sx, 87], [ex, 164] ], { renk, kesik: true, soluk: true, w: 1 }) +
          S.daire(px, py, 3, { renk, dolgu: renk });
      };
      govde += S.ok([ [0, 96], [0, 148] ], { renk: 'muted' }) +
        iz(b - 20, -75, 'basic') + iz(b + (ester ? 48 : 95), 81, 'clin') +
        form(-63 - dx, 184, ester ? 'R–COOH' : 'R₃N', 'basic') +
        form(0, 184, '+', 'muted') +
        form(69 + dx, 184, ester ? 'HO–R′' : 'CH₂=CH–COOR′', 'clin') +
        form(-63 - dx, 213, ester ? 'Acid' : 'Laudanosine', 'basic') +
        form(69 + dx, 213, ester ? 'Alcohol' : 'Acrylate', 'clin');
      return S.t(x, 22, ester ? 'Ester hydrolysis' : 'Hofmann elimination', orta) + grup(x, 0, govde) +
        S.t(x, 247, 'R, R′ · remaining parts of the molecule', { a: 'middle', c: 'm' });
    },
    metin: p => ({
      ester: 'Non-specific esterases account for 60% of atracurium metabolism. The products of this pathway are the quaternary acid, the quaternary alcohol and laudanosine. [[K3 s. 197]]',
      hof: 'At normal body temperature and pH, atracurium spontaneously breaks down into laudanosine and a quaternary monoacrylate. [[K3 s. 197]]',
      sis: 'The main breakdown pathway of cisatracurium is Hofmann elimination. The monoquaternary acrylate formed is then broken down by esterases into a monoquaternary alcohol and acrylic acid. [[K3 s. 197]]'
    })[p.kip]
  });

  VIZ.a12c_izomer = el => SEKIL.grafik(el, {
    baslik: 'Time for each isomer to reach half its initial concentration from the same starting concentration',
    vb: [640, 270], vbDar: [360, 270],
    secenek: sec('Isomer', [ ['ct', 'Cis-trans'], ['tt', 'Trans-trans'], ['cc', 'Cis-cis'] ]),
    x: { min: 0, max: 10.4, ad: 'Time (in units of the half-life of the other isomers)', adimlar: [0, 1, 10] },
    y: { min: 0, max: 100, ad: 'Initial amount remaining (%)', adimlar: [0, 50, 100] },
    yatay: () => [{ y: 50 }],
    egriler: [{ renk: 'basic', f: (x, p) => 100 * Math.pow(.5, x / (p.kip === 'cc' ? 10 : 1)) }],
    noktalar: p => [{ x: p.kip === 'cc' ? 10 : 1, y: 50, renk: 'clin' }],
    okuma: p => p.kip === 'cc' ? 'The half-life of the cis-cis isomer is 10 times that of the others, and its potency is about 10% of theirs. It does not undergo enzymatic metabolism. [[K3 s. 198]]' :
      'The cis-trans and trans-trans isomers are metabolised by plasma cholinesterase. [[K3 s. 199]]'
  });
})();
