(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  function yol(S, d, dolgu, kenar, w = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function grup(x, y, icerik, olcek = 1) {
    return `<g transform="translate(${x} ${y}) scale(${olcek})">${icerik}</g>`;
  }

  // Önden şematik kesit. Ventrikül boşlukları sistolde miyokardın içinde daralır.
  function kalp(S, sistol) {
    const damar = (d, renk, ic) => yol(S, d, 'none', renk, 17) + yol(S, d, 'none', ic, 12);
    let svg = damar('M91 59 C90 43 79 17 96 12 Q116 6 121 25 L127 46', 'crit', 'crit-soft')
      + damar('M37 65 L32 28', 'basic', 'basic-soft')
      + damar('M65 80 Q68 47 83 40 L110 34', 'basic', 'basic-soft');
    svg += yol(S, 'M31 53 C16 58 14 88 23 108 C34 136 69 160 97 172 C112 168 131 114 126 81 Q126 53 107 52 Q91 44 76 58 Q52 45 31 53Z', 'crit-soft', 'crit', 3);
    svg += yol(S, 'M28 64 Q46 46 60 64 L58 84 Q41 76 25 84Z', 'basic-soft', 'basic')
      + yol(S, 'M78 65 Q98 48 116 64 L120 80 Q101 75 82 84Z', 'crit-soft', 'crit');
    const k = sistol;
    svg += yol(S, `M29 90 Q44 83 55 92 Q58 119 ${78-k*6} ${145-k*9} Q${38+k*5} 124 29 90Z`, 'basic-soft', 'basic')
      + yol(S, `M76 92 Q99 79 113 89 Q${118-k*9} 117 99 ${151-k*13} Q${78+k*7} 124 76 92Z`, 'paper', 'crit', 3)
      + yol(S, 'M28 86 l13 6 13 -6 M80 86 l13 6 16 -8', 'none', 'muted');
    return svg;
  }
  function nabiz(faz) {
    return Math.max(0, Math.sin(Math.PI * Math.min(faz / .27, 1))) * .65
      + (faz < .18 ? faz / .18 : Math.exp(-(faz - .18) * 5)) * .46;
  }
  VIZ.a09c_kalp = el => SEKIL.sahne(el, {
    baslik: 'Heart section and schematic arterial pulse', vb: [620, 240], vbDar: [360, 350], hareket: true,
    secenek: { id: 'yanit', ad: 'Circulatory response', liste: [
      { d: 'net', ad: 'After ketamine' }, { d: 'once', ad: 'Baseline' },
    ] },
    ciz(S, t, p) {
      const net = p.yanit === 'net', siklik = net ? 1.4 : .93;
      const faz = (t * siklik) % 1;
      const x = S.dar ? 20 : 233, y = S.dar ? 293 : 155, w = S.w - x - 20;
      const dalga = Array.from({ length: 200 }, (_, i) => {
        const u = i / 199;
        const gecmis = (faz + 10 - (1-u)*3*siklik) % 1;
        return [x + u*w, y - (net ? 14 : 0) - nabiz(gecmis)*(net ? 53 : 40)];
      });
      return grup(S.dar ? 102 : 28, 7, kalp(S, nabiz(faz)), 1.05)
        + S.t(S.dar ? 180 : 107, 213, 'Myocardium', orta)
        + S.t(x, y-80, 'Arterial pressure', { c: 'b' })
        + S.cizgi([ [x,y+8], [x+w,y+8] ], { renk: 'line' })
        + S.cizgi(dalga, { renk: net ? 'crit' : 'muted', w: 3 })
        + S.t(x+w, y+31, 'Time →', { a: 'end', c: 'm' });
    },
    metin: p => p.yanit === 'net'
      ? 'Sympathetic stimulation increases circulating adrenaline and noradrenaline. This response masks mild direct myocardial depression. The pulse rate rises, and cardiac output and blood pressure increase. [[K3 s. 117]]'
      : 'Compare the interval between beats and the arterial pressure before and after ketamine. [[K3 s. 117]]',
  });

  function bobrekUstu(S) {
    return yol(S, 'M88 64 C53 45 22 68 22 111 C19 148 38 174 59 169 C79 165 84 142 70 130 Q53 110 77 102 C99 96 106 77 88 64Z', 'clin-soft', 'clin', 3)
      + yol(S, 'M71 110 Q55 118 66 129 Q81 140 76 170', 'none', 'clin', 4)
      + yol(S, 'M18 84 Q19 50 45 24 Q61 18 92 54 Q74 49 57 58 Q34 61 18 84Z', 'warn-soft', 'warn', 3)
      + yol(S, 'M32 64 Q37 47 49 36 Q62 33 74 45 Q48 44 32 64Z', 'paper', 'warn', 1.5);
  }
  VIZ.a09c_adrenal = el => SEKIL.sahne(el, {
    baslik: 'Adrenal cortex and hydroxylase activity', vb: [620, 235], vbDar: [360, 370], hareket: true,
    secenek: { id: 'durum', ad: 'Enzyme activity', liste: [
      { d: 'ilac', ad: 'Under etomidate' }, { d: 'bazal', ad: 'Basal synthesis' },
    ] },
    ciz(S, t, p) {
      const bloke = p.durum === 'ilac', dar = S.dar;
      const x = dar ? 21 : 230, y = dar ? 249 : 115, w = dar ? 318 : 365;
      let svg = grup(dar ? 118 : 30, 1, bobrekUstu(S))
        + S.t(dar ? 215 : 129, 27, 'Cortex', { c: 'b' })
        + S.cizgi(dar ? [ [211,31], [169,28] ] : [ [126,31], [81,28] ], { renk: 'warn' });
      const e = 105;
      svg += grup(x, y, yol(S, 'M70 13 C57 0 69 -24 86 -24 Q95 -24 99 -13 Q107 -2 117 -15 Q121 -29 137 -25 C160 -21 155 0 149 15 Q141 34 115 26 Q91 37 70 13Z', 'basic-soft', 'basic')
        + (bloke ? yol(S, 'M92 -28 L122 -28 Q119 -13 109 -10 Q99 -9 92 -28Z', 'clin', 'clin') : '')
        + S.akis([ [0,0], [e-44,0] ], t, { n: 3, renk: 'muted', r: 4 })
        + S.ok([ [155,0], [w-4,0] ], { renk: 'muted' })
        + S.akis([ [158,0], [w-8,0] ], t, { n: bloke ? 1 : 5, renk: 'accent', r: 4 })
        + S.t(e, -47, bloke ? 'Etomidate' : 'Active enzyme', { ...orta, renk: bloke ? 'clin' : 'basic' })
        + S.t(e, 56, ['11β- and 17α-', 'hydroxylase'], orta)
        + S.t(w-4, 56, ['Cortisol', 'Aldosterone'], { a: 'end', c: 'b' }));
      return svg;
    },
    metin: p => p.durum === 'ilac'
      ? 'Etomidate inhibits two hydroxylases. Cortisol and aldosterone synthesis falls. [[K3 s. 118]] A single dose is probably of little clinical significance in a healthy patient. In patients with sepsis, etomidate infusion for sedation has been associated with increased mortality. [[K3 s. 118–119]]'
      : 'The two hydroxylases involved in steroid synthesis in the adrenal cortex are shown with a single shared enzyme symbol. The moving dots represent the flow of synthesis. [[K3 s. 118]]',
  });

  function albumin(S) {
    return yol(S, 'M-16 -8 C-19 -17 -8 -22 0 -15 Q10 -21 15 -10 Q23 -1 14 8 Q12 18 2 13 Q-8 20 -13 11 Q-25 7 -16 -8Z', 'basic-soft', 'basic')
      + yol(S, 'M-10 -9 Q-2 -11 -3 -4 Q-4 2 4 0 T12 5 M-10 6 Q-7 2 -5 6', 'none', 'basic', 1.4);
  }
  VIZ.a09c_kinetik = el => SEKIL.sahne(el, {
    baslik: 'Protein-bound and free drug in plasma', vb: [620, 220], vbDar: [360, 225], hareket: true,
    secenek: { id: 'ilac', ad: 'Drug in plasma', liste: [
      { d: 'ketamin', ad: 'Ketamine' }, { d: 'etomidat', ad: 'Etomidate' },
    ] },
    ciz(S, t, p) {
      const ket = p.ilac === 'ketamin', sol = 18, gen = S.w-36;
      let svg = S.t(sol, 30, ket ? 'Protein-bound ≈ 25%' : 'Albumin-bound 75%', { c: 'b' });
      for (const y of [54, 152]) {
        svg += yol(S, `M${sol} ${y} q${gen/4} -5 ${gen/2} 0 t${gen/2} 0`, 'none', 'clin', 6);
      }
      for (let i = 0; i < 4; i++) {
        const x = sol + gen*(i+.5)/4, y = i%2 ? 112 : 93;
        const bagli = ket ? i === 0 : i !== 2;
        svg += grup(x, y, albumin(S))
          + S.daire(bagli ? x+12 : x+22+4*Math.sin(t+i), bagli ? y-9 : (i%2 ? 78 : 125)+4*Math.cos(t+i), 5, { renk: 'clin', dolgu: 'clin' });
      }
      return svg + grup(39,191, albumin(S), .66) + S.t(60,196, ket ? 'Plasma protein' : 'Albumin')
        + S.daire(S.w-115,190,5,{ renk:'clin', dolgu:'clin' }) + S.t(S.w-101,196, 'Drug');
    },
    metin: p => p.ilac === 'ketamin'
      ? 'About 25% of ketamine is bound to plasma proteins. One of the four drug particles is shown on the protein. [[K3 s. 118]]'
      : '75% of etomidate is bound to albumin. Three of the four drug particles are shown on the albumin. [[K3 s. 119]]',
  });
})();
