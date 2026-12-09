/* Farmakoloji 23d · K3 s. 359–367. Şemalar ölçekli molekül modelleri değildir. */
(function () {
  'use strict';
  const basic = 'var(--c-basic)', pale = 'var(--c-basic-soft)';
  const drug = 'var(--c-clin)', tint = 'var(--c-clin-soft)';
  const accent = 'var(--accent)';
  const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
  const path = (d, fill = 'none', stroke = basic, width = 2) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const group = (x, y, content, scale = 1) =>
    `<g transform="translate(${x} ${y}) scale(${scale})">${content}</g>`;
  const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const hex = (x, y, r, fill, stroke) => group(x, y, path('M-9 0l4.5-8h9L9 0l-4.5 8h-9Z', fill, stroke), r / 9);
  const block = (x, y) => group(x, y, path('M-8 8L8 -8', 'none', drug, 5));
  const label = (S, y, name) => S.t(0, y, name, { a: 'middle', c: 'b' });

  // Zar kesitinde kanal için iki lipit sırası da açılır.
  function membrane(gap = 0) {
    return repeat(21, i => {
      const x = (i - 10) * 10;
      if (gap && Math.abs(x) < gap) return '';
      return group(x, 0, path('M-2 -11l-1 6 2 4m3-10 1 5-1 5M-2 11l-1-6 2-4m3 10 1-5-1-5', 'none', basic, 1.4)
        + dot(0, -13, 3.7, basic) + dot(0, 13, 3.7, basic));
    });
  }
  function channel() {
    const side = path('M-27-23Q-11-26-9-14L-7 12Q-9 24-23 23Q-17 4-27-23Z', tint, drug);
    return side + `<g transform="scale(-1 1)">${side}</g>`;
  }
  function enzyme() {
    return path('M-38 21C-58 15-53-12-40-22C-27-37-16-33-10-21L-1-8Q9 1 18-12L27-26C43-24 54-9 46 7C41 25 28 28 17 24C-3 18-20 36-38 21Z', pale)
      + path('M-39 8q-5-13 4-20m39 30q12-5 21-2', 'none', basic, 1);
  }
  function strand(length, color = basic, offset = 0) {
    return repeat(length, i => group(offset + 10 * i, 3 * Math.sin(i * 0.7),
      path('M0 0l10 0M4 0v-9', 'none', color, 3) + dot(4, -10, 2.5, color)));
  }
  function polymerase(stop, u, mode) {
    const count = stop ? 8 : 11 + Math.floor(5 * u);
    const tip = -85 + count * 10;
    return group(tip, 4, enzyme(), 0.7)
      + group(-85, 9, strand(17))
      + group(-85, -12, '<g transform="scale(1 -1)">' + strand(count, accent) + '</g>')
      + (stop ? mode === 'end' ? hex(tip, -14, 7, tint, drug) : hex(tip + 25, 5, 8, tint, drug) : '');
  }
  function capsid(x, y, scale, open = false) {
    return group(x, y, path(open ? 'M-15-22L-28-4-18 21 8 27 27 6' : 'M-15-22L12-25 28-4 20 20-6 28-28 9-29-7Z', pale)
      + path('M-15-22l-4 18-9 13m9-13 12 23 27 1', 'none', basic, 1)
      + path('M-13 4q5-19 10-5t12-3', 'none', accent, 2.8), scale);
  }
  function virion(x, y, size) {
    const envelope = '<ellipse rx="35" ry="30" fill="' + pale + '" stroke="' + basic + '" stroke-width="3"/>';
    const surface = repeat(12, i => `<g transform="rotate(${i * 30})">${path('M0-29v-6m-3-1q3 4 6 0', 'none', basic, 2.1)}</g>`);
    return group(x, y, surface + envelope + capsid(0, 0, 0.65), size);
  }
  function entry(blocked, u) {
    const x = blocked ? 0 : -42;
    return group(0, 26, membrane())
      + path('M-6 13V4l-8-6m8 6 8-7', 'none', accent, 3)
      + virion(x + (blocked ? 0 : u * 32), -45 + u * (blocked ? 8 : 21), 0.83)
      + (blocked ? block(1, -8) : '');
  }
  function budding(retained, u) {
    const lift = retained ? 0 : 23 * u;
    return group(0, 20, membrane(26))
      + path('M-25 7Q-13 6-19-6Q-36-33-8-41Q21-49 27-23Q31-10 20-2Q13 8 26 7', pale)
      + capsid(4, -20, 0.54)
      + (retained ? block(23, 2) : virion(72, -26 - lift, 0.58));
  }
  // Aynı seçenekte iki kesiti yan yana, telefonda alt alta karşılaştır.
  function scene(el, title, choices) {
    return SEKIL.sahne(el, {
      baslik: title, vb: [640, 194], vbDar: [360, 358], hareket: true, sure: 4,
      secenek: { id: 'mode', ad: 'View', liste: choices.map(([ad]) => ({ d: ad, ad })) },
      metin: p => choices.find(c => c[0] === p.mode)[3],
      ciz: (S, t, p) => {
        const [, left, right, , draw] = choices.find(c => c[0] === p.mode);
        return [left, right].map((name, i) => {
          const x = S.dar ? 180 : 160 + i * 320, y = S.dar ? 76 + i * 178 : 83;
          return group(x, y, draw(Boolean(i), Math.min(t / 4, 1)) + label(S, 79, name));
        }).join('') + (S.dar ? S.cizgi([ [38, 177], [322, 177] ], { renk: 'line', w: 1 })
          : S.cizgi([ [320, 27], [320, 165] ], { renk: 'line', w: 1 }));
      },
    });
  }

  function ring(open) {
    return path(open ? 'M-14-13L14-13 14 14-10 18' : 'M-14-13H14V14H-14Z', 'none', drug, 4)
      + path('M14-13l22-7 11 19-15 20-18-5', 'none', drug, 3);
  }
  window.VIZ.a23d_direnc = el => scene(el, 'Mechanisms that reduce antibiotic activity', [
    ['Destruction', 'β-lactam ring', 'Amide bond cleaved', 'β-lactamase cleaves the amide bond of the ring and inactivates the antibiotic. [[K3 s. 359]]',
      (after, u) => group(-5, 17, enzyme()) + group(-9, after ? -29 - 6 * u : -48 + 10 * u, ring(after), 0.85)],
    ['Modification', 'Antibiotic', 'Molecule altered', 'Enzymatic modification of the molecule can reduce antibiotic efficacy. [[K3 s. 359]]',
      (after, u) => group(0, 20, enzyme()) + group(0, -27 + (after ? -1 : 1) * 10 * u,
        hex(-7, 0, 13, tint, drug) + hex(14, 0, 12, tint, drug) + (after ? hex(-25, -11, 9, pale, accent) : ''))],
    ['Entry', 'Passage through porin', 'Fewer porins', 'Fewer porins in the outer membrane restrict antibiotic entry into the cell. [[K3 s. 359]]',
      (after, u) => membrane(after ? 0 : 26) + (after ? '' : channel()) + hex(0, after ? -45 + 16 * u : -48 + 94 * u, 7, tint, drug)],
    ['Efflux', 'Inside the cell', 'Pumped out', 'The efflux pump actively transports the antibiotic that has entered the cell back out. [[K3 s. 359]]',
      (after, u) => membrane(26) + channel() + hex(0, after ? 39 - 87 * u : 40, 8, tint, drug)],
    ['Target', 'Fit at the target site', 'Target alteration', 'Alteration of the target site can reduce the binding affinity of the antibiotic. [[K3 s. 359]]',
      (after, u) => group(0, 19, enzyme()) + (after ? hex(2, 1, 13, pale, basic) : '')
        + hex(1, after ? -35 - 6 * u : -28 + 27 * u, 12, tint, drug)],
  ]);

  window.VIZ.a23d_viral = el => scene(el, 'Site of antiviral action in the viral cycle', [
    ['Entry', 'Approach to the membrane', 'Entry blocked', 'Enfuvirtide blocks entry of HIV into the host cell. [[K3 s. 361]]',
      entry],
    ['Uncoating', 'Genome released', 'Uncoating blocked', 'Amantadine acts on the step in which viral nucleic acid is released from its coat. [[K3 s. 361]]',
      (after, u) => capsid(-20, 0, 1.3, !after) + (after ? block(17, -18) : group(18 + u * 13, 0, strand(6, accent)))],
    ['Genome', 'DNA synthesis', 'DNA polymerase inhibition', 'Viral DNA polymerase is one of the enzymes targeted by drugs in genome synthesis. [[K3 s. 361]]',
      (after, u) => polymerase(after, u, 'enzyme')],
    ['Assembly', 'Proteins processed', 'Protease inhibition', 'Protease inhibitors disrupt processing of viral polypeptides and so prevent maturation. [[K3 s. 362–364]]', peptide],
    ['Release', 'Particle released', 'Release reduced', 'Neuraminidase inhibitors reduce release of new influenza particles from the infected cell. [[K3 s. 362–363]]', budding],
  ]);

  function activation(after, u, cmv) {
    return after ? polymerase(true, u, cmv ? 'enzyme' : 'end')
      : group(0, 20, enzyme()) + group(0, -34 + 17 * u, hex(0, 0, 13, tint, drug) + dot(18, -7 - 11 * (1 - u), 4.5, accent));
  }
  window.VIZ.a23d_herpes = el => scene(el, 'Where antiviral action begins', [
    ['Aciclovir', 'HSV/VZV thymidine kinase', 'DNA chain terminated', 'Viral thymidine kinase adds the first phosphate. The active triphosphate inhibits viral DNA polymerase and terminates the chain. [[K3 s. 362]]',
      (a, u) => activation(a, u, false)],
    ['Ganciclovir', 'CMV kinase', 'Converted to active form', 'CMV kinase adds the first phosphate. Cellular kinases convert ganciclovir to the active triphosphate. [[K3 s. 362–363]]',
      (a, u) => activation(a, u, true)],
    ['Foscarnet', 'DNA synthesis', 'Polymerase inhibition', 'In CMV, foscarnet inhibits the polymerase without needing activation by a viral kinase. [[K3 s. 363]]',
      (a, u) => polymerase(a, u, 'enzyme')],
    ['Influenza', 'New particle', 'Release from the cell reduced', 'Oseltamivir and zanamivir inhibit neuraminidase in influenza A and B. [[K3 s. 363]]', budding],
  ]);

  function peptide(blocked, u) {
    return group(0, 25, enzyme(), 0.8) + repeat(12, i => {
      const shift = blocked ? 0 : (i < 6 ? -1 : 1) * (9 + u * 12);
      const x = (i - 5.5) * 12 + shift, y = -11 + 6 * Math.sin(i * 0.8);
      return (i === 11 || (i === 5 && !blocked) ? '' : path(`M${x} ${y}l12 ${6 * Math.sin((i + 1) * 0.8) - (y + 11)}`))
        + hex(x, y, 6, i < 6 ? pale : tint, i < 6 ? basic : drug);
    }) + (blocked ? block(0, 8) : '');
  }
  window.VIZ.a23d_hiv = el => scene(el, 'HIV enzymes and antiretroviral action', [
    ['NRTIs', 'Proviral DNA elongates', 'Chain terminated', 'When active zidovudine triphosphate is incorporated into proviral DNA, it stops chain elongation. [[K3 s. 364]]',
      (a, u) => polymerase(a, u, 'end')],
    ['NNRTI', 'Reverse transcriptase', 'Enzyme directly inhibited', 'NNRTIs inhibit reverse transcriptase non-competitively without needing intracellular activation. [[K3 s. 364]]',
      (a, u) => polymerase(a, u, 'enzyme')],
    ['Protease', 'Polypeptide cleaved', 'Polypeptide stays intact', 'With protease inhibition, viral polypeptides cannot be processed, so new viral particles cannot mature. [[K3 s. 364]]', peptide],
    ['Integrase', 'Integration into host DNA', 'Integration blocked', 'Raltegravir and dolutegravir inhibit viral integrase and prevent insertion of the viral genome into host DNA. [[K3 s. 364]]',
      (a, u) => group(-100, 15, strand(7)) + group(30, 15, strand(7))
        + group(-30, a ? -28 : -28 + 43 * u, strand(6, accent)) + (a ? block(0, 1) : '')],
  ]);

  function sterols(n) {
    return repeat(n, i => group(-84 + i * 35, 0, path('M0-10l4 3-1 5 3 3-2 6', 'none', accent, 3)));
  }
  function fungalWall(after, u) {
    return group(0, 26, membrane(24)) + group(0, 28, enzyme(), 0.52)
      + repeat(3, row => repeat(after && row === 2 ? 5 : 12, i => hex(-85 + i * 15, -43 + 13 * row + 3 * Math.sin(i), 8, pale, basic)))
      + (after ? block(0, 13) : hex(0, 8 - 18 * u, 6, pale, basic));
  }
  window.VIZ.a23d_antifungal = el => scene(el, 'Location of antifungal targets in the cell', [
    ['Polyene', 'Membrane containing ergosterol', 'Leakage out through the channel', 'When a polyene binds ergosterol, a channel opens in the membrane and cell contents can leak out. [[K3 s. 365]]',
      (a, u) => membrane(a ? 25 : 0) + (a ? channel() : '') + sterols(a ? 2 : 6)
        + repeat(5, i => dot(a ? 4 * Math.sin(i) : -55 + i * 22, a ? 48 - 96 * ((u + i / 5) % 1) : 35 + 6 * Math.sin(i), 3.5, accent))],
    ['Azole', 'Membrane containing ergosterol', 'Ergosterol synthesis reduced', 'Azoles inhibit 14-α demethylase. When ergosterol synthesis falls, membrane permeability increases. [[K3 s. 366]]',
      (a, u) => membrane() + sterols(a ? 2 : 6) + group(0, 42, enzyme(), 0.5)
        + (a ? block(1, 31) : hex(0, 30 - 21 * u, 5, pale, accent))],
    ['Echinocandin', 'β-glucan network', 'Wall synthesis impaired', 'Inhibition of glucan synthase impairs β-glucan synthesis in the fungal wall. [[K3 s. 367]]', fungalWall],
    ['Flucytosine', 'Thymidylate synthase', 'Thymidylate synthase inhibition', 'Flucytosine inhibits thymidylate synthase. As a result, nucleic acid and protein synthesis are impaired. [[K3 s. 367]]',
      (a, u) => group(0, 5, enzyme(), 1.2) + (a ? hex(0, -12, 11, tint, drug) : hex(0, -41 + 23 * u, 9, pale, accent))],
  ]);
})();
