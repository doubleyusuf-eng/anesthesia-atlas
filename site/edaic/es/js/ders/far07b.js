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
    vb: [600, 340], vbDar: [360, 340], baslik: 'Concentración y dosis total al alcanzar el objetivo',
    secenek: sec('Objetivo', [ ['plazma', 'Plasma'], ['etki', 'Sitio efector'] ]),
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
        + S.t(18, 24, 'Concentración', { c: 'b' })
        + S.t(S.w - 20, 24, '━ Plasma   ┄ Sitio efector', { a: 'end', c: 'k' })
        + egri(plazma, y, 'basic') + egri(etkiYeri, y, 'clin', true)
        + S.t(x(1), y(1) - 10, 'Objetivo', { a: 'end', c: 'k' })
        + S.t(18, 200, 'Dosis total administrada', { c: 'b' })
        + egri(toplam, doz, 'accent')
        + S.t(etki ? x(.30) : x(.13), doz(etki ? .53 : .38) - 12, etki ? 'Pausa' : 'Bolo', merkez)
        + S.t(x(.82), doz(toplam(.82)) - 10, 'Mantenimiento', merkez)
        + S.t(x(.5), 323, 'Tiempo →', merkez);
    },
    metin: p => p.secim === 'etki'
      ? 'En el intervalo sombreado la bomba se detiene: con la dosis total constante, el nivel plasmático desciende y el del sitio efector asciende; cuando ambos coinciden en el objetivo, la bomba vuelve a funcionar sin sobrepasarlo. [[K3 s. 80, 84]]'
      : 'Tras el primer bolo, la dosis total sigue aumentando. La concentración plasmática se mantiene en el valor objetivo. La concentración en el sitio efector se aproxima a ese valor con retraso, a una velocidad que depende del modelo y de kₑ₀. [[K3 s. 80]]',
  });

  VIZ.a07b_hacim = el => SEKIL.grafik(el, {
    ...grafik, baslik: 'Volumen del compartimento central según el peso en los dos modelos',
    secenek: sec('Peso', [ ['70', '70 kg'], ['140', '140 kg'] ]),
    x: { min: 62, max: 148, ad: 'Peso (kg)', adimlar: [70, 140] },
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
    okuma: p => `Con ${p.secim} kg, V₁ es de ${p.secim === '70' ? '15,96' : '31,92'} L en Marsh (0,228 L/kg) y de 4,27 L en Schnider. [[K3 s. 82–83]]`,
  });

  const sinerji = x => (1 - x) / (1 + 4 * x);
  const kombinasyon = { prop: .12, orta: .31, remi: .78 };
  VIZ.a07b_sinerji = el => SEKIL.grafik(el, {
    ...grafik, baslik: 'Objetivos de propofol y remifentanilo en una isobola',
    secenek: sec('Combinación', [ ['orta', 'Sinergia máxima'], ['prop', 'Predominio de propofol'], ['remi', 'Predominio de remifentanilo'] ]),
    x: { min: 0, max: 1, ad: 'Objetivo de remifentanilo →' }, y: { min: 0, max: 1, ad: 'Objetivo de propofol →' },
    egriler: [{ f: sinerji, renk: 'basic' }],
    ek(S, p, X, Y) {
      const x = kombinasyon[p.secim], y = sinerji(x);
      const cx = X(.31), cy = Y(sinerji(.31));
      return `<ellipse cx="${cx}" cy="${cy}" rx="${X(.155)-X(0)}" ry="22" transform="rotate(29 ${cx} ${cy})" fill="none" stroke="${S.renk('muted')}" stroke-dasharray="4 4"/>`
        + S.t(X(.65), Y(.74), 'Isobola', merkez)
        + S.ok([ [X(.65), Y(.70)], [X(.58), Y(sinerji(.58)) - 5] ], { renk: 'basic', w: 1.5 })
        + S.cizgi([ [X(0), Y(y)], [X(x), Y(y)], [X(x), Y(0)] ], { renk: 'clin', kesik: true })
        + nokta(S, X(x), Y(y), 'clin');
    },
    okuma: p => ({
      orta: 'El óvalo discontinuo rodea la zona donde la curva se dobla hacia dentro y la sinergia es máxima. [[K3 s. 85]]',
      prop: 'Arriba a la izquierda se logra el mismo efecto con un objetivo de propofol más alto y uno de remifentanilo más bajo. [[K3 s. 84–85]]',
      remi: 'Abajo a la derecha se logra el mismo efecto con un objetivo de remifentanilo más alto y uno de propofol más bajo. [[K3 s. 84–85]]',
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
      + S.t(222, 25, 'Análisis de gases', { c: 'k' });
    if (!acik) s += S.akis([ [253, 76], [267, 76], [288, 80] ], t, { renk: 'basic', n: 3, r: 2.3 });
    return s;
  }

  VIZ.a07b_iletim = el => SEKIL.sahne(el, {
    vb: [690, 190], vbDar: [350, 366], baslik: 'Administración por la línea de infusión y el circuito respiratorio', hareket: true,
    secenek: sec('Hat', [ ['acik', 'Línea desconectada'], ['tam', 'Línea conectada'] ]),
    ciz(S, t, p) {
      const acik = p.secim === 'acik';
      const panel = (gaz, x, y) => `<g transform="translate(${x} ${y})">`
        + S.t(12, 19, gaz ? 'Anestesia volátil' : 'TIVA', { c: 'b' })
        + (gaz ? gazDevresi(S, t, acik) : pompa(S, t, acik))
        + S.t(12, 158, gaz ? 'Vaporizador' : 'Bomba TCI', { c: 'k' })
        + S.t(324, 158, gaz ? 'Mascarilla' : 'Vía venosa', { c: 'k', a: 'end' }) + '</g>';
      return panel(false, 2, 8) + panel(true, S.dar ? 2 : 348, S.dar ? 190 : 8);
    },
    metin: p => p.secim === 'acik'
      ? 'El fallo en la administración del agente volátil al paciente se detecta en el análisis del gas espirado; en una infusión de propofol desconectada no existe tal indicador. [[K3 s. 86]]'
      : 'El análisis del gas espirado es una medida indirecta y en tiempo real de la profundidad anestésica. En la TIVA no existe un mecanismo equivalente que asegure que llega suficiente fármaco al paciente. [[K3 s. 86]]',
  });

  const ilkYari = .17;
  const dusus = x => 1 / (1 + x / ilkYari);
  VIZ.a07b_yarilanma = el => SEKIL.grafik(el, {
    ...grafik, baslik: 'Intervalos de semivida sucesivos desde el final de la infusión',
    secenek: sec('Intervalo', [ ['ilk', 'Primera semivida'], ['ikinci', 'Segunda semivida'], ['uyanma', 'Despertar'] ]),
    x: { min: 0, max: 1, ad: 'Tiempo transcurrido desde que se detuvo la infusión →' },
    y: { min: 0, max: 1.18, ad: 'Concentración plasmática' },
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
        + S.t(X(.65), Y(.95), uyanma ? 'Hasta el nivel de despertar' : ikinci ? 'De la mitad a un cuarto' : 'Del inicio a la mitad', merkez);
    },
    okuma: p => ({
      ilk: 'La flecha indica el tiempo desde que se detiene la bomba hasta que el nivel desciende por primera vez a la mitad (semivida sensible al contexto). [[K3 s. 86]]',
      ikinci: 'Cuando el mismo nivel vuelve a reducirse a la mitad, predominan fases más lentas. La curva discontinua es el descenso esperable si la primera semivida se mantuviera constante. [[K3 s. 87–88]]',
      uyanma: 'La flecha indica el tiempo desde el final de la infusión hasta alcanzar un nivel de despertar ilustrativo. Tras una intervención prolongada con estímulos intensos, este nivel puede ser muy inferior a la mitad de la concentración al final de la infusión [[K3 s. 88]]; por eso las bombas TCI muestran el tiempo de descenso en lugar de la semivida sensible al contexto. [[K3 s. 85, 88]]',
    })[p.secim],
  });
})();
