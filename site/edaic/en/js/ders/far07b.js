(function () {
  'use strict';
  const VIZ = window.VIZ;
  const grafik = { vb: [600, 290], vbDar: [360, 290] };
  const sec = (ad, liste) => ({ id: 'secim', ad, liste: liste.map(([d, ad]) => ({ d, ad })) });
  const merkez = { a: 'middle', c: 'k' };
  const nokta = (S, x, y, renk) => S.daire(x, y, 5, { dolgu: renk, renk: 'paper', w: 2 });
  const yol = (S, d, renk, dolgu = 'none', w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  VIZ.a07b_hedef = el => SEKIL.sahne(el, {
    vb: [600, 340], vbDar: [360, 340], baslik: 'Concentration and total dose while approaching the target',
    secenek: sec('Target', [ ['plazma', 'Plasma'], ['etki', 'Effect site'] ]),
    ciz(S, t, p) {
      const etki = p.secim === 'etki';
      const x = u => 22 + (S.w - 48) * u;
      const y = c => 160 - 64 * c;
      const doz = d => 290 - 75 * d;
      const bolus = .07, bulusma = .54;
      const plazma = u => {
        if (u < bolus) return u / bolus * (etki ? 1.62 : 1);
        const kalan = Math.max(0, (bulusma - u) / (bulusma - bolus));
        return 1 + (etki ? .62 * kalan ** 1.4 : 0);
      };
      const etkiYeri = u => etki
        ? 1 - (1 - Math.min(1, u / bulusma) ** 1.55) ** 2
        : (1 - Math.exp(-5 * u)) ** 1.35;
      const toplam = u => {
        const ilk = etki ? .53 : .38;
        const idame = etki ? bulusma : bolus;
        return ilk * Math.min(1, u / bolus) + .58 * Math.log1p(Math.max(0, u - idame) * 1.8);
      };
      const egri = (fn, eksen, renk, kesik = false) => S.cizgi(Array.from({ length: 201 },
        (_, i) => [x(i / 200), eksen(fn(i / 200))]), { renk, kesik, w: 3 });
      const panel = (taban, yukseklik) => S.cizgi([ [x(0), taban - yukseklik], [x(0), taban], [x(1), taban] ], { renk: 'muted', w: 1 });
      let s = '';
      if (etki) {
        for (const [ust, alt] of [ [42, 160], [214, 290] ]) {
          s += S.kutu(x(bolus), ust, x(bulusma) - x(bolus), alt - ust, { dolgu: 'warn-soft', renk: 'none', r: 0 });
        }
      }
      return s + panel(160, 118) + panel(290, 76)
        + S.t(18, 24, 'Concentration', { c: 'b' })
        + S.t(S.w - 20, 24, '━ Plasma   ┄ Effect site', { a: 'end', c: 'k' })
        + egri(plazma, y, 'basic') + egri(etkiYeri, y, 'clin', true)
        + S.t(x(1), y(1) - 10, 'Target', { a: 'end', c: 'k' })
        + S.t(18, 200, 'Total dose given', { c: 'b' })
        + egri(toplam, doz, 'accent')
        + S.t(etki ? x(.30) : x(.13), doz(etki ? .53 : .38) - 12, etki ? 'Pause' : 'Bolus', merkez)
        + S.t(x(.82), doz(toplam(.82)) - 10, 'Maintenance', merkez)
        + S.t(x(.5), 323, 'Time →', merkez);
    },
    metin: p => p.secim === 'etki'
      ? 'In the shaded interval the pump stops: the total dose stays constant while the plasma level falls and the effect-site level rises; when the two meet at the target, the pump restarts and the effect-site concentration does not overshoot the target. [[K3 s. 80, 84]]'
      : 'After the initial bolus the total dose keeps increasing. Plasma concentration is held at the target while effect-site concentration lags behind. The model and kₑ₀ determine how quickly it approaches the target. [[K3 s. 80]]',
  });

  VIZ.a07b_hacim = el => SEKIL.grafik(el, {
    ...grafik, baslik: 'Central compartment volume by body weight in the two models',
    secenek: sec('Weight', [ ['70', '70 kg'], ['140', '140 kg'] ]),
    x: { min: 62, max: 148, ad: 'Weight (kg)', adimlar: [70, 140] },
    y: { min: 0, max: 38, ad: '', adimlar: [4.27, 15.96, 31.92] },
    egriler: [
      { f: kg => kg >= 70 && kg <= 140 ? .228 * kg : NaN, renk: 'basic' },
      { f: kg => kg >= 70 && kg <= 140 ? 4.27 : NaN, renk: 'clin', kesik: true },
    ],
    ek(S, p, X, Y) {
      const kg = +p.secim;
      const bar = (offset, v, renk) => S.kutu(X(kg) + offset, Y(v), 8, Y(0) - Y(v), { renk, dolgu: renk, r: 1 });
      return S.t(X(65), Y(35), 'V₁ (L)', { c: 'k' })
        + bar(-8, .228 * kg, 'basic') + bar(0, 4.27, 'clin')
        + S.t(X(101), Y(.228 * 101) - 12, 'Marsh', { ...merkez, renk: 'basic' })
        + S.t(X(105), Y(4.27) - 10, 'Schnider', { ...merkez, renk: 'clin' });
    },
    okuma: p => `At ${p.secim} kg, V₁ is ${p.secim === '70' ? '15,96' : '31,92'} L for Marsh (0.228 L/kg) and 4.27 L for Schnider. [[K3 s. 82–83]]`,
  });

  const sinerji = x => (1 - x) / (1 + 4 * x);
  const kombinasyon = { prop: .12, orta: .31, remi: .78 };
  VIZ.a07b_sinerji = el => SEKIL.grafik(el, {
    ...grafik, baslik: 'Propofol and remifentanil targets on an isobole',
    secenek: sec('Combination', [ ['orta', 'Strongest synergy'], ['prop', 'Propofol-dominant'], ['remi', 'Remifentanil-dominant'] ]),
    x: { min: 0, max: 1, ad: 'Remifentanil target →' }, y: { min: 0, max: 1, ad: 'Propofol target →' },
    egriler: [{ f: sinerji, renk: 'basic' }],
    ek(S, p, X, Y) {
      const x = kombinasyon[p.secim], y = sinerji(x);
      const cx = X(.31), cy = Y(sinerji(.31));
      return `<ellipse cx="${cx}" cy="${cy}" rx="${X(.155)-X(0)}" ry="22" transform="rotate(29 ${cx} ${cy})" fill="none" stroke="${S.renk('muted')}" stroke-dasharray="4 4"/>`
        + S.t(X(.65), Y(.74), 'Isobole', merkez)
        + S.ok([ [X(.65), Y(.70)], [X(.58), Y(sinerji(.58)) - 5] ], { renk: 'basic', w: 1.5 })
        + S.cizgi([ [X(0), Y(y)], [X(x), Y(y)], [X(x), Y(0)] ], { renk: 'clin', kesik: true })
        + nokta(S, X(x), Y(y), 'clin');
    },
    okuma: p => ({
      orta: 'The dashed oval encloses the region where the curve bends inwards and synergy is strongest. [[K3 s. 85]]',
      prop: 'At top left the same effect is achieved with a higher propofol and a lower remifentanil target. [[K3 s. 84–85]]',
      remi: 'At bottom right the same effect is achieved with a higher remifentanil and a lower propofol target. [[K3 s. 84–85]]',
    })[p.secim],
  });

  // İki kesitte de bağlantı aynı yatay konumdadır. Açıldığında yalnız proksimal akış sürer.
  function baglanti(S, t, acik, gaz) {
    const uc = acik ? 187 : 207, y = 80;
    const renk = gaz ? 'basic' : 'clin';
    const once = [ [123, 65], [137, 65], [145, 75], [157, y], [uc - 8, y] ];
    const sonra = [ [216, y], [230, y], [240, 76], [251, 76] ];
    const tup = pts => S.cizgi(pts, { renk: 'muted', w: gaz ? 12 : 6 })
      + S.cizgi(pts, { renk: 'paper', w: gaz ? 8 : 3 });
    let s = tup(once) + tup(sonra)
      + yol(S, `M${uc-10} 74 h6 l5 3 h5 v6 h-5 l-5 3 h-6 z`, 'muted', 'paper')
      + yol(S, 'M207 73 h8 l5 3 v8 l-5 3 h-8 z', 'muted', 'paper')
      + S.akis(once, t, { renk, n: 5, r: 2.1 });
    if (!acik) s += S.akis(sonra, t, { renk, n: 3, r: 2 });
    if (acik) s += yol(S, 'M197 69 l-4 9 7 -2 -5 13', 'warn', 'none', 2.5);
    return s;
  }

  function pompa(S, t, acik) {
    let s = yol(S, 'M13 81 Q12 78 17 76 l10 -3 h79 l10 9 4 24 q1 5 -5 5 H15 q-5 0 -4 -6 z', 'muted', 'basic-soft')
      + yol(S, 'M13 55 h5 v6 h25 v5 H18 v5 h-5 z', 'muted', 'paper')
      + yol(S, 'M34 53 h67 v4 l10 3 v3 h12 v5 h-12 v3 l-10 3 H34 z', 'muted', 'paper')
      + yol(S, 'M46 56 h51 v15 H46 z', 'clin', 'clin-soft', 1)
      + yol(S, 'M43 55 v17 M34 50 v26 M64 55 v5 M74 55 v5 M84 55 v5', 'muted')
      + S.kutu(23, 85, 52, 17, { renk: 'muted', dolgu: 'paper', r: 2 })
      + yol(S, 'M28 98 l9 -7 h32', 'clin')
      + S.daire(100, 94, 6, { dolgu: 'paper', renk: 'muted' })
      + baglanti(S, t, acik, false);
    // Damarın çift duvarı ve lümene giren periferik kanül.
    s += yol(S, 'M229 121 q24 -15 46 -17 t56 -7 v14 q-33 0 -53 7 t-49 18 z', 'basic', 'basic-soft')
      + yol(S, 'M251 73 l14 1 30 29 -3 4 -31 -25 -10 -2 z', 'muted', 'paper')
      + yol(S, 'M255 72 l6 -5 13 11 -6 5 z', 'basic', 'basic-soft');
    if (!acik) s += S.akis([ [253, 76], [263, 78], [294, 105], [312, 104], [327, 103] ], t, { renk: 'clin', n: 5, r: 2.1 });
    return s;
  }

  function gazDevresi(S, t, acik) {
    // Örnekleme kolu hasta tarafında kalır; dalga ekshale ajanın nitel izidir.
    let s = yol(S, 'M16 109 V55 q0 -5 5 -5 h39 l5 9 h41 v49 z', 'muted', 'basic-soft')
      + yol(S, 'M33 49 V37 h22 v12 M31 37 h26 v-6 H31 z', 'muted', 'paper')
      + yol(S, 'M80 60 h27 v3 h16 v6 h-16 v5 H80 z', 'muted', 'paper')
      + S.kutu(25, 64, 34, 30, { dolgu: 'paper', renk: 'muted', r: 3 })
      + yol(S, 'M34 86 l7 -13 7 13 z', 'basic', 'basic-soft')
      + baglanti(S, t, acik, true)
      + yol(S, 'M250 71 h14 l14 -18 q4 -4 7 0 l15 36 q1 5 -5 5 l-32 -13 h-13 z', 'muted', 'basic-soft')
      + yol(S, 'M286 51 q4 -2 6 3 l13 33 q2 6 -4 8 l-4 -1 z', 'basic', 'paper')
      + yol(S, 'M234 75 V47 Q234 33 220 33 H204', 'muted', 'none', 1.5)
      + S.kutu(146, 16, 59, 34, { dolgu: 'paper', renk: 'muted', r: 4 })
      + yol(S, acik ? 'M152 41 h46' : 'M152 41 h4 l3 -16 h9 l2 16 h7 l3 -16 h9 l2 16 h7', 'basic')
      + S.t(222, 25, 'Gas analysis', { c: 'k' });
    if (!acik) s += S.akis([ [253, 76], [267, 76], [288, 80] ], t, { renk: 'basic', n: 3, r: 2.3 });
    return s;
  }

  VIZ.a07b_iletim = el => SEKIL.sahne(el, {
    vb: [690, 190], vbDar: [350, 366], baslik: 'Delivery through the infusion line and breathing circuit', hareket: true,
    secenek: sec('Hat', [ ['acik', 'Disconnected'], ['tam', 'Connection intact'] ]),
    ciz(S, t, p) {
      const acik = p.secim === 'acik';
      const panel = (gaz, x, y) => `<g transform="translate(${x} ${y})">`
        + S.t(12, 19, gaz ? 'Volatile anaesthesia' : 'TIVA', { c: 'b' })
        + (gaz ? gazDevresi(S, t, acik) : pompa(S, t, acik))
        + S.t(12, 158, gaz ? 'Vaporiser' : 'TCI pump', { c: 'k' })
        + S.t(324, 158, gaz ? 'Mask' : 'Venous access', { c: 'k', a: 'end' }) + '</g>';
      return panel(false, 2, 8) + panel(true, S.dar ? 2 : 348, S.dar ? 190 : 8);
    },
    metin: p => p.secim === 'acik'
      ? 'Failure to deliver a volatile agent to the patient is detected by analysis of exhaled gas; there is no such indicator when a propofol infusion is disconnected. [[K3 s. 86]]'
      : 'Analysis of exhaled gas is a real-time, indirect measure of anaesthetic depth. In TIVA there is no equivalent mechanism that guarantees enough drug is reaching the patient. [[K3 s. 86]]',
  });

  const ilkYari = .17;
  const dusus = x => 1 / (1 + x / ilkYari);
  VIZ.a07b_yarilanma = el => SEKIL.grafik(el, {
    ...grafik, baslik: 'Successive half-time intervals from the end of the infusion',
    secenek: sec('Interval', [ ['ilk', 'First halving'], ['ikinci', 'Second halving'], ['uyanma', 'Emergence'] ]),
    x: { min: 0, max: 1, ad: 'Time since the infusion was stopped →' },
    y: { min: 0, max: 1.18, ad: 'Plasma concentration' },
    egriler: [
      { f: dusus, renk: 'basic' },
      { f: x => x < ilkYari ? NaN : 2 ** (-x / ilkYari), renk: 'muted', kesik: true, w: 2 },
    ],
    ek(S, p, X, Y) {
      const ikinci = p.secim === 'ikinci', uyanma = p.secim === 'uyanma';
      const bas = ikinci ? ilkYari : 0;
      const son = uyanma ? .89 : ikinci ? 3 * ilkYari : ilkYari;
      const c = dusus(son);
      return S.cizgi([ [X(0), Y(c)], [X(son), Y(c)], [X(son), Y(0)] ], { renk: 'clin', kesik: true, w: 1.4 })
        + S.cizgi([ [X(bas), Y(dusus(bas))], [X(bas), Y(0)] ], { renk: 'clin', kesik: true, w: 1.4 })
        + nokta(S, X(bas), Y(dusus(bas)), 'clin') + nokta(S, X(son), Y(c), 'clin')
        + S.ok([ [X(bas), Y(0) + 13], [X(son), Y(0) + 13] ], { renk: 'clin', cift: true })
        + S.t(X(.65), Y(.95), uyanma ? 'Fall to the emergence level' : ikinci ? 'Half to quarter' : 'Initial level to half', merkez);
    },
    okuma: p => ({
      ilk: 'The arrow shows the time from stopping the pump until the level first falls by half (CSHT). [[K3 s. 86]]',
      ikinci: 'As the concentration falls by half again, slower phases predominate. The dashed curve is the decline expected if the first half-time stayed constant. [[K3 s. 87–88]]',
      uyanma: 'The arrow shows the time from the end of the infusion until the concentration reaches an illustrative emergence level. After long, stimulating surgery this level may be well below half the concentration at the end of the infusion [[K3 s. 88]]; this is why TCI pumps display decrement time rather than CSHT. [[K3 s. 85, 88]]',
    })[p.secim],
  });
})();
