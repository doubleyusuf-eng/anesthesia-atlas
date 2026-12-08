/* Farmakoloji 23a · K3 s. 335–341. Boyutlar ve hareket hızları şematiktir. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({ id: 'mod', ad, liste: adlar.map(ad => ({ ad, d: ad })) });
  const dizi = (n, ciz) => Array.from({ length: n }, (_, i) => ciz(i)).join('');
  const grup = (x, y, svg) => `<g transform="translate(${x} ${y})">${svg}</g>`;
  const yol = (d, dolgu, renk, kalin = 2) =>
    `<path d="${d}" fill="${dolgu}" stroke="${renk}" stroke-width="${kalin}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const temel = 'var(--c-basic)', acik = 'var(--c-basic-soft)', ilac = 'var(--c-clin)';
  const vurgu = 'var(--accent)', soluk = 'var(--accent-soft)', kagit = 'var(--paper)';
  const etiket = (S, x, y, ad) => S.t(x, y, ad, { a: 'middle', c: 'b' });
  const nokta = (x, y, r, renk) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${renk}"/>`;

  // Fosfolipit başları dışa, kuyruklar çift tabakanın ortasına bakar.
  function membran(n) {
    return dizi(n, i => grup(i * 9, 0,
      yol('M2 2l-1 5 2 3 M4 2l2 5-1 3 M2 19l-1-5 2-3 M4 19l2-5-1-3', 'none', temel, 1)
      + nokta(3, 1, 3.3, temel) + nokta(3, 20, 3.3, temel)));
  }

  function orgu(n, sira) {
    return dizi(sira, j => dizi(n, i => grup(i * 12, j * 7,
      yol('M0 4Q3 -1 6 3T12 4' + (j < sira - 1 ? ' M6 3l3 8' : ''), 'none', vurgu, 2.2))));
  }

  function duvarKesiti(S, negatif) {
    const zar = membran(17);
    const yapilar = negatif
      ? grup(0, 42, zar) + grup(0, 83, orgu(13, 1))
        + dizi(9, i => grup(5 + i * 17, 42, yol('M0 0l-2-7 4-4-4-5 3-6', 'none', ilac, 2.4)))
      : grup(0, 45, orgu(13, 7));
    return etiket(S, 77, 0, negatif ? 'Gram-negative' : 'Gram-positive')
      + yapilar + grup(0, 105, zar)
      + S.t(77, 151, negatif ? 'Thin wall + outer membrane' : 'Thick wall', { a: 'middle', c: 'k' });
  }

  VIZ.a23a_gram = el => SEKIL.sahne(el, {
    baslik: 'Gram-positive and Gram-negative cell walls in cross-section and stain retention', vb: [640, 227], vbDar: [380, 224],
    secenek: secim('Appearance', ['Wall section', 'Staining']),
    ciz(S, t, { mod }) {
      if (mod === 'Wall section') {
        return grup(S.w * .25 - 77, 31, duvarKesiti(S, false))
          + grup(S.w * .75 - 77, 31, duvarKesiti(S, true))
          + S.t(S.w / 2, 212, 'Cytoplasmic membrane at the bottom', { a: 'middle', c: 'k m' });
      }
      const renkler = ['rebeccapurple', 'palevioletred', 'firebrick'];
      return ['Gram-positive', 'Gram-negative', 'Acid-fast'].map((ad, i) => {
        const x = S.w * (i + .5) / 3;
        const hucreler = dizi(8, k => {
          const a = k * 2.4, r = Math.sqrt(k) * 12;
          return `<ellipse cx="0" cy="0" rx="${i ? 10 : 6}" ry="${i ? 3.5 : 6}" transform="translate(${Math.cos(a)*r} ${Math.sin(a)*r}) rotate(${k*27})" fill="${renkler[i]}"/>`;
        });
        return grup(x, 90, S.daire(0, 0, 49, { dolgu: 'paper', renk: 'line' }) + hucreler)
          + etiket(S, x, 163, ad) + S.t(x, 188, ['Purple', 'Pink', 'Red'][i], { a: 'middle' });
      }).join('');
    },
    metin: ({ mod }) => mod === 'Wall section'
      ? 'In both cross-sections, the top faces the extracellular space. The mesh represents peptidoglycan. In Gram-negative bacteria, a second membrane bearing LPS chains lies above the mesh. [[K3 s. 336]]'
      : 'Gram-positive bacteria retain crystal violet. Gram-negative bacteria stain pink with the counterstain. Acid-fast bacilli remain red after exposure to acid–alcohol. [[K3 s. 336]]',
  });

  const hedefler = {
    'Wall': ['Peptidoglycan', 138, 61, 'β-lactams and glycopeptides inhibit cell wall synthesis. [[K3 s. 337]]'],
    'Ribosome': ['Ribosome', 223, 136, 'Aminoglycosides, tetracyclines, macrolides and oxazolidinones suppress protein synthesis. [[K3 s. 337–338]]'],
    'Membrane': ['Cytoplasmic membrane', 151, 76, 'Polymyxins, colistins and daptomycin disrupt the integrity of the cytoplasmic membrane. [[K3 s. 338]]'],
    'Nucleic acid': ['Nucleic acid', 117, 119, 'Fluoroquinolones, sulphonamides, rifampicin and metronidazole target nucleic acid functions. [[K3 s. 338]]'],
  };
  function ribozom(x, y) {
    return grup(x, y, yol('M-9 1Q-14-5-8-10Q-5-15 0-11Q10-13 11-5Q14 2 6 3Z', acik, temel)
      + yol('M-9 5Q0 2 10 5Q5 15-3 13Q-10 11-9 5Z', acik, temel));
  }
  VIZ.a23a_hedefler = el => SEKIL.sahne(el, {
    baslik: 'Antibiotic target in a bacterial cross-section', vb: [640, 248], vbDar: [360, 248],
    secenek: secim('Target', Object.keys(hedefler)),
    ciz(S, t, { mod }) {
      const [ad, x, y] = hedefler[mod];
      const cevre = 'M92 64H244C334 64 334 185 244 185H92C5 185 5 64 92 64Z';
      const govde = yol(cevre, acik, vurgu, 14)
        + `<path d="${cevre}" fill="none" stroke="${kagit}" stroke-width="5" stroke-dasharray="2 5"/>`
        + yol('M92 76H244C317 76 317 173 244 173H92C20 173 20 76 92 76Z', kagit, temel, 4);
      const dna = yol('M76 120C48 97 114 89 127 111S170 155 153 111S82 157 68 140S102 96 117 119S147 163 158 138', 'none', vurgu, 3);
      return grup((S.w - 340) / 2, 0, govde + dna + ribozom(223,136) + ribozom(183,99) + ribozom(255,105)
        + ribozom(195,155) + S.cizgi([ [x, y], [x + 13, 37], [237, 37] ], { renk: 'clin', w: 1.5 })
        + S.daire(x,y,6,{ renk:'clin', dolgu:'paper', w:3 })
        + etiket(S, 211, 25, ad));
    },
    metin: ({ mod }) => hedefler[mod][3],
  });

  function eritrosit(x, y) {
    return grup(x, y, yol('M-18 2C-21-7-9-13 4-10S22-1 18 6S-13 13-18 2Z', 'var(--crit-soft)', 'var(--crit)')
      + yol('M-9-1Q-2 5 9 1', 'none', 'var(--crit)', 1.6));
  }
  VIZ.a23a_yerel = el => SEKIL.sahne(el, {
    baslik: 'Passage of free drug from capillary to tissue', vb: [640, 257], vbDar: [360, 257],
    hareket: true, sure: 8, secenek: secim('Protein binding', ['Low', 'High']),
    ciz(S, t, { mod }) {
      const w = S.w - 32, dusuk = mod === 'Low';
      let resim = yol(`M0 51H${w}V141H0Z`, 'var(--crit-soft)', 'none');
      for (const y of [48, 139]) {
        resim += dizi(5, i => grup(i*w/5, y, yol(`M0 2Q${w/10} -9 ${w/5} 1Q${w/10} 13 0 6Z`, acik, temel, 1.6)
          + `<ellipse cx="${w/10}" cy="2" rx="7" ry="2.4" fill="${temel}"/>`));
      }
      resim += eritrosit(w*.17, 85) + eritrosit(w*.85, 110);
      resim += dizi(3, i => grup(w*(.3+i*.17), 96+(i%2)*17,
        yol('M-14-2Q-18-14-7-12Q0-17 4-9Q13-13 15-4Q18 6 9 7Q6 17-3 10Q-12 13-14 3Z', soluk, vurgu)
        + (!dusuk || i === 0 ? nokta(8,-7,4.2,ilac) : '')
        + (dusuk ? '' : nokta(-9,7,4.2,ilac))));
      resim += dizi(dusuk ? 7 : 2, i => {
        const u = (t / 8 + i * .37) % 1;
        return nokta(w * (.16 + .67*((i*.41 + .19)%1)) + 8*Math.sin(u*6), 68 + 140*u, 4.3, ilac);
      });
      return grup(16,0,resim) + S.t(18, 31, 'Capillary lumen', { c:'b' })
        + S.t(18, 238, 'Tissue', { c:'b' }) + S.t(S.w-15, 238, '● Drug', { a:'end', renk:'clin' });
    },
    metin: ({ mod }) => mod === 'Low'
      ? 'Small dots show the drug and lobed structures show plasma protein. Free drug can pass from the capillary into tissue. [[K3 s. 338–339]]'
      : 'At a fixed total drug concentration, a larger protein-bound fraction means a lower free drug concentration. Reaching an effective concentration in tissue may become difficult. [[K3 s. 338–339]]',
  });

  const zaman = 'Time above MIC';
  const egri = (x, mod) => (mod === zaman ? 1 : 1.65) * Math.exp(-2*x);
  const mik = Math.exp(-1);
  VIZ.a23a_pd = el => SEKIL.grafik(el, {
    baslik: 'Free drug level over the dosing interval', vb: [640,310], vbDar: [380,310],
    x: { min:0, max:1, ad:'One dosing interval' }, y: { min:0, max:1.8, ad:'Free drug level' },
    secenek: secim('Emphasis', [zaman, 'Peak level']),
    egriler: [{ f:(x,p) => egri(x,p.mod), renk:'clin' }],
    yatay: () => [{ y:mik, ad:'MIC', renk:'warn' }],
    bolgeler: p => p.mod === zaman ? [{ x1:0,x2:.5, renk:'basic-soft', ad:'Above MIC' }] : [],
    noktalar: p => p.mod === zaman ? [{ x:.5,y:mik }] : [{ x:0,y:1.65 }],
    ek: (S,p,X,Y) => p.mod === zaman
      ? S.t(X(.5),Y(0)+20,'%50',{a:'middle',c:'b'})
      : S.t(X(.08),Y(1.65),'Peak',{c:'b'}),
    okuma: p => p.mod === zaman
      ? 'For time-dependent drugs such as penicillin, the level must stay above the MIC for at least 50% of the dosing interval. The coloured area shows the time in the example. [[K3 s. 341]]'
      : 'For concentration-dependent drugs such as aminoglycosides, killing increases as the peak rises. The post-antibiotic effect can persist even after the level falls below the MIC. [[K3 s. 340–341]]',
  });

  VIZ.a23a_komb = el => SEKIL.sahne(el, {
    baslik:'Interaction of penicillin with two different drugs', vb:[640,253], vbDar:[360,253],
    hareket:true, sure:6, secenek:secim('Drug added to penicillin',['Aminoglycoside','Tetracycline']),
    ciz(S,t,{ mod }) {
      const sinerji = mod === 'Aminoglycoside';
      const kesit = grup(28, 80, orgu(10,4)) + grup(187,80,orgu(10,4))
        + (sinerji ? '' : grup(148,80,orgu(4,4)))
        + grup(28,120,membran(31));
      let ayrinti = '';
      if (sinerji) {
        ayrinti = dizi(5, i => {
          const u = (t/6+i/5)%1;
          return nokta(164+15*Math.cos(u*5),48+153*u,4.5,ilac);
        }) + etiket(S,165,29,'Aminoglycoside entry')
          + ribozom(175,199);
      } else {
        ayrinti = ribozom(168,185) + nokta(176,178,5,ilac)
          + etiket(S,165,29,'Growth suppressed')
          + S.t(58,204,'Tetracycline',{c:'k'})
          + S.cizgi([ [138,198], [157,198], [176,178] ],{renk:'clin',w:1.4});
      }
      return grup((S.w-330)/2,0,kesit + ayrinti + S.t(28,234,'Cytoplasm',{c:'k m'}));
    },
    metin: ({ mod }) => mod === 'Aminoglycoside'
      ? 'When penicillin disrupts wall synthesis, aminoglycoside entry into the cell increases. This combination can show a rapid bactericidal effect. [[K3 s. 341]]'
      : 'Tetracycline suppresses protein synthesis and growth. Because the lytic effect of penicillin depends on growth, some bacteria become less susceptible to penicillin. [[K3 s. 337–338]] [[K3 s. 341]]',
  });
})();
