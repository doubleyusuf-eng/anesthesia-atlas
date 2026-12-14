(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb: [640, 280], vbDar: [380, 270] };
  const sec = (ad, liste) => ({ id: 'secim', ad, liste: liste.map(([d, ad]) => ({ d, ad })) });
  const kalan = x => Math.exp(-x);
  const orta = { a: 'middle', c: 'b k' };
  const zaman = { min: 0, max: 3, ad: 'Tiempo (t/τ)', adimlar: [0, 1, 2, 3] };
  const duzey = { min: 0, max: 1, ad: 'Concentración relativa', adimlar: [0, 0.5, 1] };
  const yol = (a, b, f) => Array.from({ length: 101 }, (_, i) => f(a + (b - a) * i / 100));
  const nokta = (S, x, y, renk) => S.daire(x, y, 5, { renk: 'paper', dolgu: renk, w: 2 });
  const kilavuz = (S, pts) => S.cizgi(pts, { renk: 'muted', kesik: true, w: 1.3 });

  // Şırınga, piston ve lümen aynı yerel koordinat sisteminde hareket eder.
  function siringa(S, doluluk, akiyor, t) {
    const piston = 145 - 91 * doluluk;
    const hat = [ [189, 40], [213, 40], [225, 47], [239, 62], [258, 69], [276, 69] ];
    let svg = S.cizgi(hat, { renk: 'muted', w: 8 }) + S.cizgi(hat, { renk: 'paper', w: 5 });
    if (akiyor) svg += S.akis(hat, t, { renk: 'clin', n: 5, r: 2 });
    svg += S.kutu(47, 21, 109, 38, { renk: 'basic', r: 4 })
      + S.kutu(piston, 24, 153 - piston, 32, { dolgu: 'clin-soft', renk: 'clin-soft', r: 1 })
      + S.cizgi([ [156, 23], [168, 31], [168, 36], [189, 36], [189, 44], [168, 44], [168, 49], [156, 57], [156, 23] ], { dolgu: 'basic-soft', renk: 'basic' })
      + S.cizgi([ [47, 14], [47, 66] ], { renk: 'basic', w: 4 })
      + S.kutu(piston - 47, 37, 47, 6, { dolgu: 'basic-soft', renk: 'basic', r: 1 })
      + S.kutu(piston - 50, 25, 5, 30, { dolgu: 'basic', renk: 'basic', r: 2 })
      + S.kutu(piston - 3, 23, 6, 34, { dolgu: 'ink', renk: 'ink', r: 1 });
    for (let x = 61; x < 147; x += 12) svg += S.cizgi([ [x, 22], [x, 29] ], { renk: 'basic', w: 1 });
    return svg;
  }

  VIZ.a06a_model = el => SEKIL.sahne(el, {
    vb: [640, 225], vbDar: [380, 325], hareket: true, sure: 12,
    baslik: 'Administración con jeringa y estimación simultánea de la concentración',
    secenek: sec('Admin.', [ ['inf', 'Perfusión a ritmo fijo'], ['bol', 'Bolo único'] ]),
    ciz(S, t, p) {
      const inf = p.secim === 'inf';
      // Bolus için kısa enjeksiyon evresi, model zamanının başlangıcından önce gösterilir.
      const u = inf ? t / 12 : Math.max(0, (t - 0.6) / 11.4);
      const doluluk = inf ? 1 - u : Math.max(0, 1 - t / 0.6);
      const x0 = S.dar ? 47 : 346, x1 = S.w - 28;
      const y0 = S.dar ? 270 : 169, y1 = S.dar ? 150 : 46;
      const X = v => x0 + (x1 - x0) * v;
      const Y = v => y0 - (y0 - y1) * v;
      const C = v => inf ? 1 - kalan(3 * v) : kalan(3 * v);
      const pts = yol(0, u, v => [X(v), Y(C(v))]);
      return '<g transform="translate(' + (S.dar ? 48 : 14) + ',' + (S.dar ? 22 : 57) + ')">'
        + siringa(S, doluluk, doluluk > 0, t) + '</g>'
        + S.t(S.dar ? 184 : 148, S.dar ? 116 : 155, inf ? 'Entrada a ritmo fijo' : 'Dosis única', orta)
        + S.t(x0, y1 - 18, 'Concentración plasmática', { c: 'b k' })
        + S.cizgi([ [x0, y1], [x0, y0], [x1, y0] ], { renk: 'muted', w: 1.5 })
        + S.t(x1, y0 + 25, 'Tiempo', { a: 'end', c: 'k' })
        + S.cizgi(yol(0, 1, v => [X(v), Y(C(v))]), { renk: 'muted', kesik: true, w: 1.5 })
        + S.cizgi([ [x0, y0], ...pts, [X(u), y0] ], { dolgu: 'clin-soft', renk: 'none' })
        + S.cizgi(pts, { renk: 'clin', w: 3.5 })
        + nokta(S, X(u), Y(C(u)), 'clin');
    },
    metin: p => (p.secim === 'inf'
      ? 'Mientras el émbolo avanza a velocidad constante, el nivel plasmático sube primero con rapidez y luego se aproxima al estado estacionario.'
      : 'Al completarse el bolo, la curva parte de C₀. Sin nueva entrada de fármaco, el nivel plasmático desciende de forma progresiva.')
      + ' [[K3 s. 53–54]]',
  });

  const sureler = { yari: Math.LN2, tau: 1, uc: 3 };
  VIZ.a06a_ustel = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Eliminación y acumulación con la misma constante de velocidad', x: zaman, y: duzey,
    secenek: sec('Tiempo trans.', [ ['tau', 'Const. de tiempo τ'], ['yari', 'Semivida t½'], ['uc', '3τ'] ]),
    egriler: [
      { f: kalan, renk: 'basic', ad: 'Bolo', adYer: 0.8 },
      { f: x => 1 - kalan(x), renk: 'clin', ad: 'Perfusión', adYer: 0.75 },
    ],
    ek(S, p, X, Y) {
      const x = sureler[p.secim];
      return kilavuz(S, [ [X(x), Y(0)], [X(x), Y(1)] ])
        + S.t(X(Math.LN2), Y(0) - 8, 't½', { a: 'middle', c: 'k' })
        + S.t(X(1) + 8, Y(0) - 8, 'τ', { a: 'middle', c: 'k' })
        + nokta(S, X(x), Y(kalan(x)), 'basic')
        + (p.secim === 'yari' ? S.daire(X(x), Y(0.5), 8, { renk: 'clin', dolgu: 'none' })
          : nokta(S, X(x), Y(1 - kalan(x)), 'clin'));
    },
    okuma: p => ({
      yari: 'En t½ las dos curvas se cruzan. Tras el bolo queda la mitad de C₀ y con la perfusión se alcanza la mitad del nivel en estado estacionario.',
      tau: 'Al cabo de una τ, tras el bolo queda C₀/e. Con la perfusión se alcanza aproximadamente el 63% del nivel en estado estacionario.',
      uc: 'Al cabo de 3τ, la eliminación tras el bolo es casi completa y la concentración durante la perfusión casi ha alcanzado el estado estacionario.',
    })[p.secim] + ' [[K3 s. 53–54]]',
  });

  const logOrnek = {
    bir: [1, '10⁰ = 1', 'log 1 = 0'], bes: [5, '10<tspan baseline-shift="super" font-size="75%">0,699</tspan> ≈ 5', 'log 5 ≈ 0,699'],
    on: [10, '10¹ = 10', 'log 10 = 1'], bin: [1000, '10³ = 1000', 'log 1000 = 3'],
    dogal: [2, 'e<tspan baseline-shift="super" font-size="75%">0,693</tspan> ≈ 2', 'ln 2 ≈ 0,693'],
  };
  VIZ.a06a_log = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Logaritmo y proyección del número elegido sobre la curva',
    x: { min: 0, max: 1, ad: 'Número (x)' }, y: { min: -1, max: 1, ad: 'Exp. (y)' },
    secenek: sec('Número y base', [ ['bir', '1'], ['bes', '5'], ['on', '10'], ['bin', '1000'], ['dogal', '2 (ln)'] ]),
    ek(S, p, X, Y) {
      const [x, kuvvet] = logOrnek[p.secim];
      const dogal = p.secim === 'dogal', genis = x === 1000;
      const log = dogal ? Math.log : Math.log10;
      const xmax = genis ? 1100 : dogal ? 3 : 11;
      const ymax = genis ? 3.4 : 1.3, ymin = -1;
      const xx = v => X(v / xmax), yy = v => Y(2 * (v - ymin) / (ymax - ymin) - 1);
      const ticks = genis ? [0, 1000] : dogal ? [0, 1, 2] : [0, 1, 5, 10];
      let svg = S.cizgi([ [xx(0), yy(0)], [xx(xmax), yy(0)] ], { renk: 'muted', w: 1 });
      for (const v of ticks) svg += S.t(xx(v), yy(ymin) + 18, String(v), { a: 'middle', c: 'k' });
      for (const v of genis ? [-1, 0, 1, 2, 3] : [-1, 0, 1]) {
        svg += S.t(xx(0) - 8, yy(v) + 4, String(v), { a: 'end', c: 'k' });
      }
      // Logaritmik örnekleme yalnız çizgi çözünürlüğü içindir. Eksenler doğrusaldır.
      const bas = dogal ? Math.exp(ymin) : 10 ** ymin;
      svg += S.cizgi(yol(Math.log(bas), Math.log(xmax), u => [xx(Math.exp(u)), yy(log(Math.exp(u)))]), { renk: 'basic', w: 3 })
        + kilavuz(S, [ [xx(x), yy(ymin)], [xx(x), yy(log(x))], [xx(0), yy(log(x))] ])
        + nokta(S, xx(x), yy(log(x)), 'clin');
      return svg + S.t(xx(xmax * (x / xmax > 0.5 ? 0.28 : 0.73)), yy(-0.64), kuvvet, orta);
    },
    okuma: p => logOrnek[p.secim][2] + (p.secim === 'dogal' ? '. [[K3 s. 56]]' : '. [[K3 s. 54–55]]'),
  });

  VIZ.a06a_turev = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Pendiente de la tangente y orden cinético', y: duzey,
    x: { min: 0, max: 1, ad: 'Tiempo (relativo)' },
    secenek: sec('Cinética', [ ['bir', 'Primer orden'], ['sifir', 'Orden cero'] ]),
    param: [{ id: 't', ad: 'Posición de la tangente (tiempo relativo)', min: 0.2, max: 0.8, adim: 0.01, deger: 0.25 }],
    egriler: [{ f: (x, p) => p.secim === 'bir' ? kalan(3 * x) : 1 - x, renk: 'basic' }],
    ek(S, p, X, Y) {
      const t = p.t, bir = p.secim === 'bir';
      const c = bir ? kalan(3 * t) : 1 - t, m = bir ? -3 * c : -1;
      const dx = 0.17, a = [X(t), Y(c)], b = [X(t + dx), Y(c + dx * m)];
      return S.cizgi([a, [b[0], a[1]], b, a], { renk: 'clin', dolgu: 'clin-soft', w: 1.4 })
        + S.cizgi([ [X(t - dx), Y(c - dx * m)], b ], { renk: 'clin', w: 3, kesik: true })
        + nokta(S, ...a, 'clin')
        + S.t(X(0.97), Y(0.91), bir ? 'dC/dt = −kC' : 'dC/dt = −k', { a: 'end', c: 'b' });
    },
    okuma: p => (p.secim === 'bir'
      ? 'Al desplazar la tangente a la derecha, la altura del triángulo disminuye. A la misma distancia horizontal se lee un descenso menor.'
      : 'La tangente coincide con la recta. Al cambiar su posición, la altura del triángulo y la velocidad de descenso no varían.') + ' [[K3 s. 56]]',
  });

  const araliklar = { erken: [0, 1], gec: [1, 2], tum: [0, Infinity] };
  VIZ.a06a_alan = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Límites de tiempo y área bajo la curva', x: zaman, y: duzey,
    secenek: sec('Límites de integración', [ ['erken', '0 → τ'], ['gec', 'τ → 2τ'], ['tum', '0 → ∞'] ]),
    ek(S, p, X, Y) {
      const [a, b] = araliklar[p.secim], son = Math.min(b, zaman.max);
      const pts = yol(a, son, x => [X(x), Y(kalan(x))]);
      let svg = S.cizgi([ [X(a), Y(0)], ...pts, [X(son), Y(0)] ], { dolgu: 'clin-soft', renk: 'none' });
      for (const x of yol(a, son, x => x).filter((_, i) => i % 5 === 0)) {
        svg += S.cizgi([ [X(x), Y(0)], [X(x), Y(kalan(x))] ], { renk: 'clin', soluk: true, w: 1 });
      }
      svg += S.cizgi(yol(0, 3, x => [X(x), Y(kalan(x))]), { renk: 'basic', w: 3 })
        + nokta(S, X(a), Y(kalan(a)), 'clin');
      if (Number.isFinite(b)) svg += nokta(S, X(b), Y(kalan(b)), 'clin');
      else svg += S.ok([ [X(2.9), Y(kalan(2.9))], [X(3.11), Y(kalan(3.11))] ], { renk: 'basic' });
      const ix = X(3) - 102, iy = Y(0.85);
      return svg + S.t(ix, iy, '∫', { c: 'b' })
        + S.t(ix + 9, iy - 12, { erken: 'τ', gec: '2τ', tum: '∞' }[p.secim], { c: 'k' })
        + S.t(ix + 9, iy + 9, a === 0 ? '0' : 'τ', { c: 'k' })
        + S.t(ix + 33, iy, 'C(t) dt', { c: 'b' });
    },
    okuma: p => ({
      erken: 'En la primera constante de tiempo la curva está más alta. Compare el área sombreada con el área bajo la curva en el siguiente intervalo de igual duración.',
      gec: 'La anchura del intervalo sigue siendo τ. Como la concentración es menor, el área sombreada disminuye.',
      tum: 'El sombreado empieza en cero y continúa hasta el infinito en la cola de la curva que sobrepasa la ventana visible.',
    })[p.secim] + ' [[K3 s. 53–57]]',
  });
})();
