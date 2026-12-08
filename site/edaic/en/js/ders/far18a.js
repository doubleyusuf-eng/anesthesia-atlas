/* Farmakoloji 18a · Özgün mekanizma çizimleri, K3 s. 279–284. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const merkez = { a: 'middle', c: 'b' };
  const sec = (ad, liste) => ({ id: 'durum', ad, liste: liste.map(d => ({ d, ad: d })) });
  const sahne = { vb: [640, 233], vbDar: [360, 432], hareket: true };
  const grup = (x, y, svg) => '<g transform="translate(' + x + ' ' + y + ')">' + svg + '</g>';
  function yol(S, d, dolgu, renk, w = 2) {
    return '<path d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(renk)
      + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function ikili(S, sol, sag) {
    return S.dar ? grup(30, 0, sol) + grup(30, 214, sag)
      : grup(7, 7, sol) + grup(328, 7, sag);
  }
  function zar(S, y) {
    let svg = yol(S, 'M8 0H292V32H8Z', 'basic-soft', 'none');
    for (let x = 12; x <= 288; x += 12) {
      for (const yon of [1, -1]) {
        const h = yon === 1 ? 0 : 32;
        svg += yol(S, 'M' + (x - 2) + ' ' + h + 'l-2 ' + 7 * yon + ' 2 ' + 6 * yon
          + ' M' + (x + 2) + ' ' + h + 'l2 ' + 6 * yon + ' -1 ' + 7 * yon, 'none', 'line', 1.5)
          + S.daire(x, h, 3.7, { dolgu: 'basic-soft', renk: 'basic', w: 1 });
      }
    }
    return grup(0, y, svg);
  }
  function kanal(S, x, y, renk) {
    const kanat = yol(S, 'M-10 -34Q-23 -44 -36 -31C-52 -10 -28 0 -27 18L-29 43Q-29 61 -15 57Q-8 54 -12 36L-16 11Q-18 -8 -8 -21Q-4 -30 -10 -34Z', renk + '-soft', renk, 2.5);
    const por = yol(S, 'M-23 -3H23V36H-23Z', 'paper', 'none');
    return grup(x, y, por + kanat + '<g transform="scale(-1 1)">' + kanat + '</g>');
  }
  function iyon(S, t, x, disari, guclu) {
    const hat = [ [x, 60], [x, 179] ];
    if (disari) hat.reverse();
    return S.ok(hat, { renk: 'accent', w: 1.4 }) + S.akis(hat, t, { n: guclu ? 7 : 3, hiz: 0.4, renk: 'accent', r: 4 });
  }
  function pentamer(S, bdz) {
    let svg = '';
    ['α', 'β', 'α', 'δ', 'γ'].forEach((ad, i) => {
      const renk = bdz && i === 0 ? 'clin' : 'basic';
      svg += '<g transform="rotate(' + i * 72 + ')">'
        + yol(S, 'M-32 -45C-42 -63 -12 -83 15 -69Q38 -65 38 -48C37 -36 21 -30 12 -18Q-3 -11 -15 -24Z', renk + '-soft', renk)
        + '<g transform="translate(0 -46) rotate(' + -i * 72 + ')">' + S.t(0, 5, ad, merkez) + '</g></g>';
    });
    return grup(150, 112, svg) + S.t(150, 204, 'Central Cl⁻ pore', merkez);
  }
  VIZ.a18a_gaba = el => SEKIL.sahne(el, {
    ...sahne, baslik: 'GABA receptors and ion conductance',
    secenek: sec('Receptor', ['GABAᴀ', 'GABAᴀ + BDZ', 'GABAʙ']),
    ciz(S, t, { durum }) {
      const b = durum === 'GABAʙ', bdz = durum === 'GABAᴀ + BDZ';
      let sol = S.t(150, 22, b ? 'Baclofen · GABAʙ' : 'GABAᴀ · top view', merkez);
      let sag = S.t(150, 22, b ? 'Separate K⁺ channel' : 'Membrane section', merkez) + zar(S, 108)
        + kanal(S, 150, 109, 'basic') + iyon(S, t, 150, b, bdz)
        + S.t(150, 205, b ? 'K⁺ efflux' : 'Cl⁻ influx', merkez);
      if (b) {
        sol += zar(S, 108) + yol(S, 'M96 70C90 40 149 39 164 59Q176 75 152 83L153 148Q149 159 143 150L137 98Q132 88 128 100L125 146Q121 156 116 144L113 85Q96 84 96 70Z', 'clin-soft', 'clin')
          + yol(S, 'M135 151Q143 135 159 146Q169 140 180 150Q194 170 178 177Q165 186 152 174Q132 178 135 151Z', 'accent-soft', 'accent')
          + S.ok([ [191, 161], [212, 161], [234, 146] ], { renk: 'accent' })
          + S.akis([ [191, 161], [212, 161], [234, 146] ], t, { renk: 'accent', n: 2, r: 3 })
          + S.t(150, 205, 'G-protein', merkez);
      } else {
        sol += pentamer(S, bdz);
        sag += grup(181, 83, yol(S, 'M-7 -2Q-8 -11 0 -9L8 -5Q11 2 3 5Q-3 8 -7 -2Z', 'accent-soft', 'accent'))
          + S.t(199, 81, 'GABA', { c: 'k' });
        if (bdz) sag += grup(117, 85, yol(S, 'M-9 -3L-4 -10L6 -9L9 0L2 5Z', 'clin-soft', 'clin'))
          + S.t(99, 82, 'BDZ', { a: 'end', c: 'k' });
      }
      return ikili(S, sol, sag);
    },
    metin: ({ durum }) => ({
      'GABAᴀ': 'GABA increases the frequency of channel opening. As Cl⁻ conductance increases, the neurone is hyperpolarised. [[K3 s. 279]]',
      'GABAᴀ + BDZ': 'BDZ binds to the α subunit of the GABA-activated receptor and potentiates Cl⁻ conductance. [[K3 s. 279]]',
      'GABAʙ': 'The effect of baclofen is mediated by GABAʙ. This receptor increases K⁺ conductance via a G-protein and second messengers. [[K3 s. 279]]',
    })[durum],
  });

  // Yalnız halka açılmasına katılan çekirdek gösterilir. Renkli bağ imindir.
  function halka(S, acik) {
    const c = acik ? 'basic' : 'clin';
    let svg = yol(S, 'M50 84L77 68L104 84V116L77 132L50 116ZM56 87V112M78 75L98 87M78 125L98 113', 'none', 'muted');
    svg += yol(S, 'M104 84L127 66 M148 64L168 64L194 87L188 101 M104 116L145 136', 'none', c, 3)
      + S.t(137, 69, 'N', merkez) + S.t(184, 121, acik ? 'NH₃⁺' : 'N', merkez);
    if (acik) {
      svg += yol(S, 'M145 136l4 13 M149 135l4 13', 'none', c)
        + S.t(154, 165, 'O', merkez);
    } else {
      svg += yol(S, 'M145 136L173 117 M146 129L170 113', 'none', c, 3);
    }
    return svg;
  }
  VIZ.a18a_midazolam = el => SEKIL.sahne(el, {
    ...sahne, baslik: 'The diazepine ring of midazolam and its passage across the lipid membrane',
    secenek: sec('Medium', ['Vial', 'Physiological pH']),
    ciz(S, t, { durum }) {
      const acik = durum === 'Vial';
      const sol = S.t(150, 23, acik ? 'Vial · pH 3.5' : 'Physiological pH', merkez)
        + grup(24, 1, halka(S, acik)) + S.t(150, 194, acik ? 'Open diazepine ring' : 'Closed diazepine ring', merkez);
      const u = (t * 0.22 + 0.16) % 1;
      const gecis = [ [150, 54], [150, 165] ];
      const [x, y] = acik ? [150 + 25 * Math.sin(u * Math.PI * 2), 75 + 5 * Math.cos(u * Math.PI * 2)] : S.boyunca(gecis, u);
      const simge = yol(S, 'M-11 -6L-1 -12L9 -7L11 3' + (acik ? ' M4 9' : 'L4 9') + 'L-7 7L-11 -6', 'paper', acik ? 'basic' : 'clin', 2.5);
      const sag = S.t(150, 23, acik ? 'Aqueous medium' : 'Passage across the lipid membrane', merkez)
        + zar(S, 104) + (acik ? '' : S.ok([ [150, 49], [150, 169] ], { renk: 'clin', kesik: true }))
        + grup(x, y, simge) + S.t(150, 194, acik ? 'Ionised form' : '89% un-ionised', merkez);
      return ikili(S, sol, sag);
    },
    metin: ({ durum }) => durum === 'Vial' ? 'At pH 3.5 the ring is open. Ionised midazolam is water-soluble. [[K3 s. 280]]'
      : 'When pH exceeds 4, the ring closes. At physiological pH, 89% of midazolam is in the un-ionised form and can cross the lipid membrane. [[K3 s. 280]]',
  });

  VIZ.a18a_bdz_met = el => SEKIL.sahne(el, {
    vb: [640, 285], vbDar: [360, 290], hareket: true, baslik: 'Active metabolites of diazepam',
    secenek: sec('Pathway followed', ['All pathways', 'Temazepam branch']),
    ciz(S, t, { durum }) {
      const x = S.w / 2, a = S.dar ? 82 : 143, b = S.w - a;
      const tum = durum === 'All pathways';
      let svg = grup(x - 14, 22, yol(S, 'M-31 8Q-36 -7 -17 -13Q2 -19 21 -11L45 -9Q35 1 18 3Q6 6 -2 17Q-11 30 -25 28Q-34 27 -31 8Z', 'clin-soft', 'clin')
        + yol(S, 'M8 -13Q4 -2 -1 5', 'none', 'clin'))
        + S.t(x, 70, 'Diazepam', merkez);
      function dal(pts, etkin) {
        return S.ok(pts, { renk: etkin ? 'clin' : 'line', w: etkin ? 2.5 : 1.5 })
          + (etkin ? S.akis(pts, t, { renk: 'clin', n: 2, r: 3, hiz: 0.26 }) : '');
      }
      svg += dal([ [x, 78], [x, 93], [a, 112], [a, 130] ], tum)
        + dal([ [x, 78], [x, 93], [b, 112], [b, 130] ], true)
        + S.t(a, 152, 'Desmethyldiazepam', merkez) + S.t(b, 152, 'Temazepam', merkez)
        + dal([ [a, 161], [a, 180], [x, 213], [x, 224] ], tum)
        + dal([ [b, 161], [b, 180], [x, 213], [x, 224] ], true)
        + S.t(b + 2, 203, '< %5', { a: 'middle', renk: 'clin', c: 'b' })
        + S.t(x, 248, 'Oxazepam', merkez);
      return svg;
    },
    metin: ({ durum }) => durum === 'All pathways' ? 'All three metabolites of diazepam are active. Their glucuronide derivatives are excreted in the urine. [[K3 s. 281–282]]'
      : 'Less than 5% of temazepam is converted to oxazepam. The moving markers show the direction of conversion. [[K3 s. 282]]',
  });

  VIZ.a18a_flumazenil = el => SEKIL.sahne(el, {
    ...sahne, baslik: 'Competition at the benzodiazepine binding pocket',
    secenek: sec('Binding', ['BDZ bound', 'Flumazenil bound']),
    ciz(S, t, { durum }) {
      const f = durum === 'Flumazenil bound';
      function ligand(x, y, antagonist) {
        return grup(x, y, yol(S, antagonist ? 'M-24 -10L-6 -22L22 -14L21 -2L10 2L6 14Q0 23 -7 13L-12 2L-23 1Z'
          : 'M-23 -4Q-28 -19 -13 -20Q-1 -30 12 -18Q24 -19 23 -4L12 2L6 14Q0 23 -7 13L-12 2Z',
        antagonist ? 'accent-soft' : 'clin-soft', antagonist ? 'accent' : 'clin'));
      }
      const serbest = S.boyunca([ [246, 68], [252, 60] ], (1 + Math.sin(t * 2)) / 2);
      const sol = S.t(150, 22, 'BDZ binding pocket', merkez)
        + yol(S, 'M32 119C42 91 90 93 114 112Q128 124 137 109L144 123Q150 138 157 123L164 109Q176 120 189 109C221 86 260 110 265 140Q267 160 239 168Q198 179 149 165C98 176 45 182 32 153Q24 135 32 119Z', 'basic-soft', 'basic', 2.5)
        + ligand(150, 109, f) + S.t(150, 76, f ? 'Flumazenil' : 'BDZ', merkez)
        + (f ? ligand(...serbest, false) + S.t(249, 40, 'BDZ', merkez) : '')
        + S.t(150, 202, 'Activated GABAᴀ receptor', merkez);
      const sag = S.t(150, 22, 'Cl⁻ conductance', merkez) + zar(S, 108)
        + kanal(S, 150, 109, 'basic') + iyon(S, t, 150, false, !f)
        + S.t(150, 205, f ? 'BDZ effect reversed' : 'Potentiated by BDZ', merkez);
      return ikili(S, sol, sag);
    },
    metin: ({ durum }) => durum === 'BDZ bound' ? 'BDZ potentiates Cl⁻ conductance at the activated GABAᴀ receptor. [[K3 s. 279]]'
      : 'Flumazenil competes with BDZ for the same binding site and reverses the BDZ effect. [[K3 s. 282–283]]',
  });

  VIZ.a18a_deks = el => SEKIL.sahne(el, {
    ...sahne, baslik: 'Biphasic circulatory effect of dexmedetomidine',
    secenek: sec('Circulatory response', ['Start of loading dose', 'Later phase']),
    ciz(S, t, { durum }) {
      const erken = durum === 'Start of loading dose';
      const d = erken ? 19 : 0;
      let damar = '';
      for (const yon of [1, -1]) {
        const duvar = yol(S, 'M12 -39C65 -40 91 ' + (-39 + d) + ' 150 ' + (-39 + d) + 'S236 -40 288 -39V-60C225 -61 205 -51 150 -51S69 -61 12 -60Z', 'clin-soft', 'clin');
        damar += '<g transform="translate(0 117) scale(1 ' + yon + ')">' + duvar;
        for (let x = 35; x < 280; x += 33) {
          const y = -49 + (erken ? 13 : 4) * Math.sin(x / 300 * Math.PI);
          damar += grup(x, y, yol(S, 'M-12 1Q-2 -7 12 -1Q2 6 -12 1Z', 'clin', 'none'));
        }
        damar += '</g>';
      }
      for (let i = 0; i < 4; i++) {
        const x = 20 + ((t * 32 + i * 66) % 260);
        damar += grup(x, 116 + Math.sin(i * 2) * 7, yol(S, 'M-8 0Q-5 -7 4 -5Q12 -3 8 2Q1 9 -7 5Z', 'clin-soft', 'clin', 1.4));
      }
      const sol = S.t(150, 22, 'Vascular smooth muscle', merkez) + damar
        + S.t(150, 204, erken ? 'α₂B stimulation · pressure ↑' : 'Arterial pressure ↓', merkez);
      let sinaps = yol(S, 'M112 41V61C111 75 76 78 77 104Q78 127 109 128H192Q221 124 218 101C215 78 182 77 181 59V41', 'basic-soft', 'basic');
      for (const x of [105, 140, 182]) sinaps += S.daire(x, 105, 8, { renk: 'basic', dolgu: 'paper' });
      sinaps += yol(S, 'M68 163Q143 153 230 161L230 172Q143 164 68 174Z', 'basic-soft', 'basic');
      for (let i = 0; i < (erken ? 6 : 2); i++) {
        const x = 99 + (i * 53) % 93;
        sinaps += S.akis([ [x, 129], [x + 6, 156] ], t + i, { renk: 'accent', n: 1, r: 3.5, hiz: 0.55 });
      }
      const sag = S.t(150, 22, 'Central nerve terminal', merkez) + sinaps
        + S.t(150, 204, erken ? 'Noradrenaline release' : 'Noradrenaline ↓ · heart rate ↓', merkez);
      return ikili(S, sol, sag);
    },
    metin: ({ durum }) => durum === 'Start of loading dose'
      ? 'With parenteral loading, the α₂B receptors of vascular smooth muscle are stimulated. Arterial pressure may initially rise. [[K3 s. 284]]'
      : 'Hypotension and bradycardia then develop with reduced central noradrenaline release. [[K3 s. 284]]',
  });
})();
