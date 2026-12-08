(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = { a: 'middle', c: 'b' };
  function secim(ad, adlar) {
    return { id: 'secili', ad, liste: adlar.map(ad => ({ ad, d: ad })) };
  }
  function yol(S, d, renk, dolgu = 'none', w = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function grup(x, y, ic, olcek = 1) {
    return `<g transform="translate(${x} ${y}) scale(${olcek})">${ic}</g>`;
  }

  function izdusum(S, x, aktif, secili) {
    const renk = secili ? 'clin' : 'muted';
    return grup(x, 99, yol(S, 'M0 -38V39 M-30 0H30', renk)
      + S.t(0, -45, 'COOH', mid) + S.t(0, 60, 'CH₃', mid)
      + S.t(-43, 5, aktif ? 'H' : 'Ar', mid) + S.t(43, 5, aktif ? 'Ar' : 'H', mid)
      + S.daire(0, 0, 4, { dolgu: renk, renk })
      + S.t(0, 96, aktif ? 'S · active' : 'R · inactive', { ...mid, renk }));
  }
  VIZ.a10d_profil = el => SEKIL.sahne(el, {
    baslik: 'Chiral centre in the R and S enantiomers of ibuprofen', vb: [640, 226], vbDar: [360, 226],
    secenek: secim('Form examined', ['R-ibuprofen', 'S-dexibuprofen']),
    ciz: (S, t, p) => {
      const x = S.w / 2, aralik = S.dar ? 98 : 180;
      return izdusum(S, x - aralik, false, p.secili === 'R-ibuprofen')
        + izdusum(S, x + aralik, true, p.secili === 'S-dexibuprofen')
        + S.t(x, 78, 'Isomerase', { a: 'middle', c: 'k' })
        + S.ok([ [x - aralik + 59, 99], [x + aralik - 59, 99] ], { renk: 'clin' });
    },
    metin: p => (p.secili === 'R-ibuprofen'
      ? 'Most of the inactive R form is converted to the S form by an isomerase in the gut and liver.'
      : 'The active enantiomer is dexibuprofen. Compare the positions of H and the aromatic group (Ar) in the two drawings.') + ' [[K3 s. 162]]',
  });

  function bobrek(S) {
    return yol(S, 'M5 -28C-16 -44 -36 -22 -34 0S-17 37 0 32C12 28 15 16 9 11Q-3 4 7 -4C23 -16 16 -23 5 -28Z', 'basic', 'basic-soft')
      + yol(S, 'M-9 -18Q-16 -6 -3 0Q7 5 13 8C22 12 12 28 21 41 M-15 17Q-14 6 -3 0', 'basic');
  }
  function karaciger(S) {
    return yol(S, 'M-48 13C-51 -7 -39 -29 -13 -31C11 -34 36 -24 49 -23Q46 -8 24 -3Q11 0 2 12C-9 22 -27 19 -43 28Q-47 28 -48 13Z', 'clin', 'clin-soft')
      + yol(S, 'M4 -27Q-2 -21 -1 -9T-7 13', 'clin')
      + yol(S, 'M-9 13Q-7 5 -2 4Q4 6 1 14Q-2 23 -8 22Q-12 20 -9 13Z M0 5Q9 7 8 19L15 30', 'basic', 'basic-soft');
  }
  const atilim = { 'Tenoxicam': [66, 33], Meloksikam: [50, 50] };
  VIZ.a10d_atilim = el => SEKIL.sahne(el, {
    baslik: 'Distribution of inactive metabolites between the two excretion routes', vb: [640, 290], vbDar: [360, 290],
    hareket: true, secenek: secim('Oxicam', Object.keys(atilim)),
    ciz: (S, t, p) => {
      const x = S.w / 2, dx = S.dar ? 87 : 152;
      let svg = S.t(x, 26, 'Inactive metabolite', mid)
        + S.cizgi([ [x, 51], [x, 75] ], { renk: 'muted', w: 25 });
      atilim[p.secili].forEach((pay, i) => {
        const son = x + (i ? dx : -dx), renk = i ? 'clin' : 'basic';
        const pts = [ [x, 75], [son, 132], [son, 153] ];
        svg += S.cizgi(pts, { renk, w: pay * 0.45 }) + S.akis(pts, t, { renk: 'paper', r: 2.5, n: 4, hiz: 0.25 })
          + grup(son, 191, i ? karaciger(S) : bobrek(S))
          + S.t(son, 259, (i ? 'Bile' : 'Urine') + ' · %' + pay, { ...mid, renk });
      });
      return svg;
    },
    metin: p => p.secili === 'Tenoxicam'
      ? 'The reported proportions of the inactive tenoxicam metabolite excreted in urine and bile are 66% and 33%, respectively. [[K3 s. 163]]'
      : 'The inactive metabolites of meloxicam are excreted in equal shares in urine and bile (50% and 50%). [[K3 s. 163]]',
  });

  const oran = { Selekoksib: 30, 'Parecoxib / valdecoxib': 61, Etorikoksib: 344 };
  VIZ.a10d_oran = el => SEKIL.grafik(el, {
    baslik: 'COX-2 inhibition ratios relative to COX-1 inhibition', vb: [640, 281], vbDar: [360, 307],
    x: { min: 0, max: 360, ad: 'COX-2 / COX-1 inhibition ratio', adimlar: [0, 100, 200, 300] },
    y: { min: 0, max: 3.4, ad: '', adimlar: [] },
    secenek: secim('Drug compared', Object.keys(oran)),
    ek: (S, p, X, Y) => Object.entries(oran).map(([ad, deger], i) => {
      const y = Y(2.6 - i), secili = ad === p.secili, renk = secili ? 'clin' : 'muted';
      return S.t(X(0) + 6, y - 16, ad + ' · 1:' + deger, { c: secili ? 'b' : '', renk })
        + S.cizgi([ [X(0), y], [X(deger), y] ], { renk, w: secili ? 3 : 1.5 })
        + S.daire(X(deger), y, secili ? 7 : 5, { renk, dolgu: secili ? renk : 'paper' });
    }).join(''),
    okuma: p => p.secili + ': taking COX-1 inhibition as one unit, COX-2 inhibition is ' + oran[p.secili]
      + ' birimdir. ' + ({ Selekoksib: '[[K3 s. 163]]', 'Parecoxib / valdecoxib': '[[K3 s. 164]]', Etorikoksib: '[[K3 s. 166]]' })[p.secili],
  });

  // Bağ çizgilerini atom etiketlerinden ayır; tüm döngü boyunca ürün de görünür.
  function sulfon(S, x, y, onIlac) {
    return grup(x, y, S.t(-53, 5, 'Ar', mid) + S.t(-12, 5, 'S', mid)
      + S.t(-12, -34, 'O', mid) + S.t(-12, 45, 'O', mid)
      + yol(S, 'M-38 0H-22 M-14 -11V-27 M-9 -11V-27 M-14 11V29 M-9 11V29 M-2 0H16', 'ink')
      + S.t(37, 5, onIlac ? 'NH' : 'NH₂', { ...mid, renk: 'clin' }));
  }
  VIZ.a10d_hidroliz = el => SEKIL.sahne(el, {
    baslik: 'Formation of valdecoxib from parecoxib by hydrolysis in the liver', vb: [640, 292], vbDar: [360, 292],
    hareket: true, sure: 6,
    ciz: (S, t) => {
      const x = S.w / 2, v = Math.min(1, t / 3);
      const ayrilma = Math.sin(v * Math.PI / 2);
      return sulfon(S, x - 63, 66, true)
        + grup(x - 63, 66, `<g opacity="${1 - ayrilma * 0.94}">` + yol(S, 'M54 0H73', 'accent', 'none', 3) + '</g>')
        + grup(x + ayrilma * 15 - 63, 66 - ayrilma * 7, S.t(83, 5, 'C', mid) + S.t(83, -31, 'O', mid)
          + yol(S, 'M81 -10V-24 M86 -10V-24 M94 0L113 -12L136 0', 'accent'))
        + S.t(x + (S.dar ? 0 : 162), S.dar ? 131 : 70, 'Parecoxib', mid)
        + S.ok([ [x, 140], [x, 172] ], { renk: 'clin' }) + S.t(x + 12, 164, 'Hydrolysis', { renk: 'clin' })
        + sulfon(S, x - 22, 222, false)
        + S.t(x + (S.dar ? 0 : 162), S.dar ? 287 : 226, 'Valdecoxib', mid);
    },
    metin: () => 'Inactive parecoxib is hydrolysed in the liver to active valdecoxib. [[K3 s. 164–165]] Their half-lives are 20 minutes and 8 hours respectively. [[K3 s. 166]] One of the metabolites of valdecoxib is also a COX-2 antagonist. [[K3 s. 165]]',
  });

  function kolon(S) {
    // Haustralarla çevrili çıkan, transvers ve inen kolon; altta çekum ve sigmoid.
    const eksen = 'M-38 49C-46 34 -44 11 -43 -15S-45 -40 -31 -43S-11 -31 4 -32S28 -45 38 -39S43 -15 42 4S46 32 36 40S10 39 10 56Q10 63 15 68';
    let svg = yol(S, eksen, 'basic', 'none', 20) + yol(S, eksen, 'basic-soft', 'none', 15);
    for (const y of [-21, -6, 9, 24, 37]) {
      svg += yol(S, 'M-51 ' + y + 'q6 4 12 1 M35 ' + y + 'q5 4 13 1', 'basic', 'none', 1.5);
    }
    return svg + yol(S, 'M-28 -48l-4 10 M-14 -43l-4 9 M0 -40v10 M16 -42l3 9 M31 -47l3 10 M-37 56q4 11 -2 13', 'basic');
  }
  const ra = 'Rheumatoid arthritis';
  VIZ.a10d_bilesen = el => SEKIL.sahne(el, {
    baslik: 'Cleavage of sulfasalazine in the colon and the active component', vb: [640, 270], vbDar: [360, 290],
    secenek: secim('Disease', [ra, 'Inflammatory bowel disease']), hareket: true, sure: 6,
    ciz: (S, t, p) => {
      const cx = S.dar ? 65 : 139, x = S.dar ? 239 : 410, y = 127;
      const u = Math.min(1, t / 3), sec = p.secili === ra;
      const halka = (renk, yon) => yol(S, 'M-17 0l8 -14h17l8 14 -8 14h-17Z M-11 -1l6 -9 M5 -10l6 9 M5 10h-11', renk, renk === 'muted' ? 'paper' : renk + '-soft')
        + grup(yon * 17, 0, yol(S, yon < 0 ? 'M0 0h-5q-2 -5 -4 0t-4 0' : 'M0 0h5q2 -5 4 0t4 0', renk, 'none', 1.5));
      const urun = (yon, renk) => {
        const iskelet = halka(renk, yon) + yol(S, yon < 0 ? 'M17 0h8' : 'M-17 0h-8', renk);
        return `<g transform="rotate(${yon * 90})">${iskelet}</g>`
          + S.t(0, -29, 'NH₂', { a: 'middle', c: 'k', renk });
      };
      return grup(cx, y, kolon(S), S.dar ? 0.86 : 1.32)
        + S.t(cx, S.dar ? 218 : 244, 'Colon', { a: 'middle', c: 'k' })
        + S.cizgi([ [cx + 41, y - 8], [x - 63, 52] ], { kesik: true, renk: 'line' })
        + S.cizgi([ [cx + 41, y + 8], [x - 73, 189] ], { kesik: true, renk: 'line' })
        + S.t(x, 32, 'Sulfasalazine', mid)
        + grup(x - 34, 67, halka('clin', -1)) + grup(x + 34, 67, halka('basic', 1))
        + S.t(x, 72, 'N=N', { a: 'middle', c: 'k' })
        + S.ok([ [x, 94], [x, 123] ], { renk: 'muted' })
        + grup(x - 19 - u * 28, 155 + u * 6, urun(-1, sec ? 'clin' : 'muted'))
        + grup(x + 19 + u * 28, 155 + u * 6, urun(1, sec ? 'muted' : 'basic'))
        + S.t(x - 47, 214, 'Sulfapyridine', { a: 'middle', c: 'k', renk: sec ? 'clin' : 'muted' })
        + S.t(x + 47, 214, '5-ASA', { a: 'middle', c: 'k', renk: sec ? 'muted' : 'basic' })
        + S.t(x + (sec ? -47 : 47), 235, 'Active', { ...mid, renk: sec ? 'clin' : 'basic' });
    },
    metin: p => (p.secili === ra ? 'In rheumatoid arthritis the active component is sulfapyridine.' : 'In inflammatory bowel disease the active component is 5-aminosalicylic acid (5-ASA).') + ' [[K3 s. 168]]',
  });

  VIZ.a10d_yara = el => SEKIL.adim(el, {
    baslik: 'Decision to restart two weeks after surgery according to wound status',
    vb: [640, 285], vbDar: [360, 285], oto: false,
    adimlar: [
      { ad: 'Both conditions favourable', metin: 'Treatment can be restarted if the wound has healed adequately and there are no signs of infection. [[K3 s. 168]]' },
      { ad: 'Signs of infection or uncertain healing', metin: 'Continue to withhold the drug if there are signs of infection or wound healing is uncertain. [[K3 s. 168]]' },
    ],
    ortak: (S, i) => {
      const x = S.w / 2, d = S.dar ? 83 : 147;
      let svg = S.t(x, 22, '2 weeks after surgery', mid) + S.ok([ [x, 32], [x, 52] ])
        + grup(x, 117, yol(S, 'M0 -62L113 0 0 62 -113 0Z', 'basic', 'basic-soft')
          + S.t(0, -10, ['Has the wound healed', 'and is there no', 'sign of infection?'], { a: 'middle', c: 'k', lh: 16 }));
      ['Yes', 'No / doubtful'].forEach((ad, j) => {
        const son = x + (j ? d : -d), renk = j === i ? (j ? 'warn' : 'ok') : 'muted';
        svg += S.ok([ [x + (j ? 56 : -56), 149], [son, 174], [son, 218] ], { renk, w: j === i ? 3 : 1.5 })
          + S.t(son + (j ? -7 : 7), 201, ad, { a: j ? 'end' : 'start', c: 'k', renk })
          + S.kutu(son - 76, 222, 152, 49, { renk, dolgu: j === i ? renk + '-soft' : 'paper',
            yazi: j ? ['On hold', 'tutulur'] : ['Can be', 'restarted'] });
      });
      return svg;
    },
  });
})();
