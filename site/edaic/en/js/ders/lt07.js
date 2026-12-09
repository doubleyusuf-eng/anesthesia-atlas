(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = { a: 'middle', c: 'b' };

  VIZ.lt07_yer = (el) => karar(el, 'Block classification and drug-free interval', ['Is the block in the', 'superficial group?'], [
    ['Superficial', ['While treatment continues', 'a block may be considered'], 'Femoral and popliteal sciatic blocks are in the superficial group. Assess whether pressure can be applied to the puncture site if bleeding occurs. [[L05 s. 4, 10]]'],
    ['Deep / neuraxial', ['Apply the drug-specific interval', 'and target'], 'The rules for neuraxial procedures apply to lumbar plexus and proximal sciatic blocks. The distance between skin and nerve alone does not determine the risk class. [[L05 s. 4, 10]]']
  ]);

  // Her satırın başlangıcı aynı olayı, uç işareti asgari süreyi gösterir.
  function sureler(baslik, secenek, adlar, eksen, satirlar, metin) {
    return {
      baslik, vb: [640, 310], vbDar: [360, 310],
      secenek: { id: 'mod', ad: secenek, liste: adlar.map((ad, i) => ({ ad, d: String(i) })) },
      x: { min: 0, max: 48, ad: eksen, adimlar: [0, 12, 24, 36, 48] },
      y: { min: 0, max: 1, ad: '', adimlar: [] },
      ek(S, p, X, Y) {
        const rows = satirlar[Number(p.mod)];
        const start = X(0);
        let svg = '';
        rows.forEach(([ad, h], i) => {
          const y = Y(0.84 - i * (rows.length === 2 ? 0.64 : 0.32));
          const col = ['basic', 'clin', 'accent'][i];
          svg += S.t(start, y - 16, ad, { c: 'b' })
            + S.cizgi([ [start, y], [X(h), y] ], { renk: col, w: 7 })
            + S.daire(X(h), y, 5, { dolgu: 'paper', renk: col, w: 3 })
            + S.t(X(h), y + 22, h ? '≥ ' + h + ' sa' : 'Immediately',
              { a: h === 48 ? 'end' : h === 0 ? 'start' : 'middle', renk: col, c: 'b k' });
        });
        return svg;
      },
      okuma: (p) => metin[Number(p.mod)]
    };
  }
  VIZ.lt07_oral = (el) => SEKIL.grafik(el, sureler('Minimum intervals for low-dose DOACs', 'Creatinine clearance',
    ['CrCl ≥30 mL/min', 'CrCl &lt;30 mL/min'], 'From last dose (hours)',
    [24, 30].map(h => [ ['Rivaroxaban / edoxaban', h], ['Apixaban', 36], ['Dabigatran', 48] ]),
    ['For low doses, the shortest interval between the last dose and the procedure is 24, 36 or 48 hours depending on the drug. [[L05 s. 7]]',
      'When CrCl is below 30 mL/min, the lower limit rises to 30 hours for rivaroxaban and edoxaban. [[L05 s. 7]]']));
  VIZ.lt07_heparin = (el) => SEKIL.grafik(el, sureler('Minimum intervals for LMWH', 'Creatinine clearance',
    ['CrCl ≥30 mL/min', 'CrCl &lt;30 mL/min'], 'From last dose (hours)',
    [1, 2].map(k => [ ['Low-dose LMWH', 12 * k], ['High-dose LMWH', 24 * k] ]),
    ['A daily dose above 50 anti-Xa IU/kg is classed as high. The shortest interval before the procedure is 12 hours for a low dose and 24 hours for a high dose. [[L05 s. 8]]',
      'If CrCl is below 30 mL/min, the options are to halve the dose or double the waiting time. The chart shows the interval required when the dose is not halved. [[L05 s. 8]]']));
  VIZ.lt07_trombosit = (el) => SEKIL.grafik(el, sureler('Restarting P2Y12 inhibitors', 'Clopidogrel dose',
    ['75 mg maintenance', '300 mg loading'], 'After catheter removal (hours)',
    [0, 48].map((h, i) => [ [i ? 'Clopidogrel · 300 mg' : 'Clopidogrel · 75 mg', h], ['Prasugrel / ticagrelor', 24] ]),
    ['Once the catheter is removed, clopidogrel 75 mg can be given without delay. At least 24 hours must pass for prasugrel and ticagrelor. [[L05 s. 9]]',
      'Wait at least 2 days before giving clopidogrel 300 mg. On the scale this interval is shown as 48 hours. [[L05 s. 9]]']));

  VIZ.lt07_olcum = (el) => karar(el, 'Residual effect of a high-dose direct Xa inhibitor', ['Does it measure', 'the drug level?'], [
    ['Drug level', ['Drug-calibrated test', '&lt;30 ng/mL'], 'For a patient on a high-dose direct Xa inhibitor, the calibrated drug level target for a neuraxial or deep procedure is below 30 ng/mL. [[L05 s. 9]]'],
    ['Anti-Xa activity', ['Anti-Xa activity', '≤0.1 IU/mL'], 'The alternative target is an anti-Xa activity of 0.1 IU/mL or below. The measurement can change the time between the last dose and the procedure. [[L05 s. 9]]']
  ]);

  // İki olası sonuç birlikte görünür. Seçim, izlenen karar dalını vurgular.
  function karar(el, baslik, soru, dallar) {
    return SEKIL.adim(el, {
      baslik, vb: [640, 250], vbDar: [360, 250], oto: false,
      adimlar: dallar.map(([ad, , metin], i) => ({
        ad, metin,
        ciz(S) {
          const m = S.w / 2;
          const dx = S.dar ? 87 : 115;
          const koseler = [ [m, 9], [m + dx, 62], [m, 115], [m - dx, 62] ];
          let svg = '<path d="' + S.d(koseler) + 'Z" fill="' + S.renk('basic-soft')
            + '" stroke="' + S.renk('basic') + '" stroke-width="2"/>' + S.t(m, 56, soru, middle);
          dallar.forEach((dal, j) => {
            const x = S.w * (j ? 0.75 : 0.25);
            const renk = i === j ? 'accent' : 'muted';
            svg += S.ok([ [m, 115], [m, 130], [x, 130], [x, 178] ], { renk: renk, w: i === j ? 3 : 1.5 })
              + S.t(x + 9, 155, j ? 'No' : 'Yes', { renk: renk })
              + S.kutu(x - (S.dar ? 82 : 124), 181, S.dar ? 164 : 248, 55,
                { yazi: dal[1], renk: renk, dolgu: i === j ? 'accent-soft' : 'paper' });
          });
          return svg;
        }
      }))
    });
  }
  VIZ.lt07_acil = (el) => SEKIL.sahne(el, {
    baslik: 'Idarucizumab binding dabigatran', vb: [640, 256], vbDar: [360, 250],
    hareket: true, sure: 5, dongu: false,
    secenek: { id: 'durum', ad: 'Reversal', liste: [
      { d: 'fab', ad: 'Idarucizumab' }, { d: 'pcc', ad: 'PCC / aPCC' }
    ] },
    ciz(S, t, p) {
      const ozgul = p.durum === 'fab';
      const cx = S.w / 2, cy = 143;
      const u = S.clamp(t / 3, 0, 1);
      const x = ozgul ? S.lerp(51, cx + 2, u) : 51 + 15 * Math.sin(t);
      const y = ozgul ? S.lerp(67, cy - 39, u) : 67;
      const pat = (d, fill, stroke) => '<path d="' + d + '" fill="' + S.renk(fill) + '" stroke="' + S.renk(stroke) + '" stroke-width="2.5"/>';
      let svg = '<g transform="translate(' + cx + ' ' + cy + ')">';
      if (ozgul) {
        // İki zincirin değişken uçları arasındaki cep, küçük molekülü karşılar.
        svg += pat('M-4 70 C-25 77 -47 62 -42 43 Q-55 29 -43 12 C-63 -4 -58 -32 -43 -45 Q-49 -58 -35 -63 Q-18 -64 -18 -51 L-18 -40 Q-15 -25 -2 -25 L5 -10 Q12 15 0 28 Q12 51 -4 70Z','basic-soft','basic')
          + pat('M2 69 Q-9 49 4 28 Q16 13 7 -11 L1 -25 Q18 -27 20 -37 L18 -47 Q17 -60 29 -60 Q43 -59 43 -46 C61 -36 60 -8 48 4 Q58 23 44 37 Q48 61 28 70 Q13 77 2 69Z','clin-soft','clin');
        svg += '<g fill="none" stroke-linecap="round" opacity=".55">'
          + pat('M-43 -32 Q-54 -7 -32 -4 Q-13 -1 -23 13 M-35 19 Q-11 19 -18 38 Q-32 52 -16 60', 'none', 'basic')
          + pat('M33 -41 Q51 -26 37 -11 Q23 -2 33 9 M36 17 Q12 8 18 33 Q34 45 19 60', 'none', 'clin')
          + '</g>';
      } else {
        for (const [dx,dy,angle] of [ [-28,1,-20],[19,21,12],[46,-23,44] ]) {
          svg += '<g transform="translate('+dx+' '+dy+') rotate('+angle+')">'
            + pat('M-13 -20 Q-4 -31 9 -21 Q24 -19 17 -4 Q26 8 14 18 Q2 26 -7 15 Q-22 17 -21 4 Q-29 -9 -13 -20Z','basic-soft','basic') + '</g>';
        }
      }
      svg += '</g><g transform="translate('+x+' '+y+')">'
        + pat('M-15 -3 L-9 -12 L0 -11 L6 -5 L14 -8 L18 -1 L12 6 L3 5 L-3 12 L-11 8Z','warn-soft','warn') + '</g>';
      return svg + S.t(18, 25, 'Dabigatran', {c:'b', renk:'warn'})
        + S.t(cx, 239, ozgul ? 'Idarucizumab · antibody fragment' : 'Non-specific haemostatic agents', middle);
    },
    metin: p => p.durum === 'fab'
      ? 'Idarucizumab is a specific antibody fragment that binds dabigatran. If the anticoagulant effect is completely reversed, an emergency neuraxial or deep procedure may be considered. [[L05 s. 9, 22]]'
      : 'Administration of PCC or aPCC does not change the drug-free interval required for dabigatran. [[L05 s. 9]]'
  });
  VIZ.lt07_izlem = (el) => SEKIL.cizim(el, {
    baslik: 'Epidural haematoma in the thoracic spinal canal', giris: 'In the axial section, anterior is at the top. A new or progressive neurological finding after a neuraxial procedure raises suspicion of haematoma. [[L05 s. 10]]',
    gorunumler: [{ ad: 'Axial section', resim: '../img/literatur/07-hematom.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 571, y: 358, ad: 'Epidural haematoma', metin: 'The purple collection lies behind the dura. In a neurological deficit suggesting haematoma, urgent imaging is needed. The preferred method is MRI. [[L05 s. 10, 28]]' },
        { x: 497, y: 288, ad: 'Spinal cord', metin: 'Compression of the spinal cord may present with leg weakness or numbness and sphincter dysfunction. If indicated, surgical decompression should be performed within 6 hours. [[L05 s. 10, 28]]' }
      ] }]
  });
})();
