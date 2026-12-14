(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const secim = (ad, adlar) => ({ id: 'gorunum', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const boyut = { vb: [640, 240], vbDar: [360, 240] };

  // Boyutsuz çizim koordinatları. Eksenlere klinik değer atanmaz.
  function grafik(S, etiket) {
    const X = u => 56 + u * (S.w - 82);
    const Y = v => 195 - v * 138;
    const eksen = S.ok([ [X(0), Y(0)], [X(1), Y(0)]], { renk: 'muted' })
      + S.ok([ [X(0), Y(0)], [X(0), 39]], { renk: 'muted' })
      + S.t(X(0), 24, etiket, { c: 'b' }) + S.t(X(1), 226, 'Tiempo', { a: 'end' });
    function egri(fn, renk = 'accent', kesik = false, son = 1) {
      const noktalar = Array.from({ length: 91 }, (_, i) => {
        const u = i * son / 90;
        return [X(u), Y(fn(u))];
      });
      return S.cizgi(noktalar, { renk, kesik, w: kesik ? 2 : 3 });
    }
    return { X, Y, eksen, egri };
  }

  VIZ.a06b_bolus = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Concentración tras el bolo, logaritmo natural y tangente inicial',
    secenek: secim('Vista', ['Const. de tiempo', 'Concentración', 'Logaritmo natural']),
    ciz(S, t, { gorunum }) {
      const log = gorunum === 'Logaritmo natural';
      const { X, Y, eksen, egri } = grafik(S, log ? 'ln C' : 'Concentración plasmática');
      let svg = eksen + egri(log ? u => 1 - 0.91 * u : u => Math.exp(-3 * u))
        + S.t(X(0) - 6, Y(1) + 4, log ? 'ln C₀' : 'C₀', { a: 'end' });
      if (log) return svg + S.t(X(0.53), Y(0.64), 'Pend. −k', { c: 'b' });
      if (gorunum === 'Const. de tiempo') {
        const x = X(1 / 3), y = Y(1 / Math.E);
        svg += S.cizgi([ [X(0), Y(1)], [x, Y(0)]], { renk: 'clin', kesik: true })
          + S.cizgi([ [X(0), y], [x, y], [x, Y(0)]], { renk: 'muted', kesik: true })
          + S.t(x + 10, y - 10, '37%', { c: 'b', renk: 'accent' })
          + S.daire(x, y, 4, { dolgu: 'accent' }) + S.t(x, 218, 'τ', orta)
          + S.t(X(0) - 5, y + 4, 'C₀/e', { a: 'end' });
      }
      return svg;
    },
    metin: ({ gorunum }) => ({
      'Concentración': 'Observe el punto inicial. Tras el bolo, la concentración disminuye desde C₀ primero con rapidez y después cada vez más despacio. [[K3 s. 57–60]]',
      'Logaritmo natural': 'El eje del tiempo no cambia; si en el eje vertical se usa ln C, la curva se convierte en una recta. [[K3 s. 59–60]]',
      'Const. de tiempo': 'En el instante en que la tangente inicial corta el eje del tiempo, la curva real aún está en el nivel C₀/e. [[K3 s. 61]]',
    })[gorunum],
  });

  const zaman = { min: 0, max: 1, ad: 'Tiempo' };
  const boyGrafik = { vb: [640, 308], vbDar: [380, 310] };

  VIZ.a06b_infuzyon = el => SEKIL.grafik(el, {
    ...boyGrafik, baslik: 'Fluctuación de la concentración con la misma entrada media de fármaco',
    x: zaman, y: { min: 0, max: 1.68, ad: 'Concentración plasmática' },
    secenek: secim('Entre bolos', ['Bolos espaciados', 'Bolos frec.']),
    egriler: [{ f: x => -Math.expm1(-5 * x), renk: 'basic', w: 3 }],
    yatay: () => [{ y: 1, renk: 'muted' }],
    ek(S, { gorunum }, X, Y) {
      // Zaman ve konsantrasyon boyutsuz. Aralık kısalırken ortalama giriş sabit tutulur.
      const n = gorunum === 'Bolos frec.' ? 12 : 5;
      const aralik = 5 / n;
      const iz = [ [X(0), Y(0)] ];
      let kalan = 0;
      for (let i = 0; i < n; i++) {
        const tepe = kalan + aralik;
        for (let j = 0; j <= 20; j++) {
          kalan = tepe * Math.exp(-aralik * j / 20);
          iz.push([X((i + j / 20) / n), Y(kalan)]);
        }
      }
      return S.cizgi(iz, { renk: 'clin', w: 2 })
        + S.t(X(0) - 4, Y(1) + 5, 'Cₛₛ', { a: 'end', c: 'b k' })
        + S.t(X(0.97), Y(1.64), 'Bolos intermitentes', { a: 'end', renk: 'clin', c: 'b k' })
        + S.t(X(0.97), Y(0.39), 'Infusión constante', { a: 'end', renk: 'basic', c: 'b k' });
    },
    okuma: ({ gorunum }) => (gorunum === 'Bolos frec.'
      ? 'En el dibujo, la entrada media no cambia. Cuanto más corto es el intervalo entre bolos, más se acercan el pico y el valle.'
      : 'Cada bolo eleva el nivel plasmático un escalón. Entre dos dosis, el nivel desciende de forma exponencial.')
      + ' [[K3 s. 59–60]] La curva de infusión constante se aproxima al nivel Cₛₛ, en el que la entrada y la salida se igualan. [[K3 s. 60–61]]',
  });

  // Şeffaf karışım haznesinin menisküsü ve iç doku, kinetik hacmi simgeler.
  function hazne(S, x, y, r, h, renk) {
    const boya = S.renk(renk), ton = S.renk(renk + '-soft');
    const ust = '<ellipse rx="' + r + '" ry="8"';
    let cam = '<path d="M-' + r + ' 0v' + h + 'a' + r + ' 8 0 0 0 ' + (2*r) + ' 0V0" fill="' + S.renk('paper') + '" stroke="' + boya + '"/>';
    cam += '<path d="M-' + r + ' 18v' + (h-18) + 'a' + r + ' 8 0 0 0 ' + (2*r) + ' 0V18Z" fill="' + ton + '" stroke="' + boya + '"/>';
    cam += ust + ' cy="18" fill="' + ton + '" stroke="' + boya + '"/>' + ust + ' fill="none" stroke="' + boya + '"/>';
    for (let i = 0; i < 10; i++) {
      const dx = (((i * 7 + i*i) % 17) / 16 - 0.5) * r * 1.5;
      const dy = 28 + ((i * 3 % 10) / 10) * (h - 31);
      cam += S.daire(dx, dy, 2.3, { dolgu: renk, renk });
    }
    return '<g transform="translate(' + x + ' ' + y + ')">' + cam + '</g>';
  }

  function kanal(S, yol, renk, t, hiz, etkin = true) {
    return S.cizgi(yol, { renk: 'line', w: 11 }) + S.cizgi(yol, { renk: 'paper', w: 7 })
      + S.ok(yol, { renk: etkin ? renk : 'muted', w: 1.6 })
      + (etkin ? S.akis(yol, t, { renk, hiz, n: 3, r: 3.3 }) : '');
  }

  VIZ.a06b_gecis = el => SEKIL.sahne(el, {
    vb: [640, 250], vbDar: [380, 250], hareket: true,
    baslik: 'Paso del fármaco entre dos volúmenes cinéticos y salida desde el compartimento central',
    secenek: secim('Vía seguida', ['Distrib.', 'Retorno', 'Eliminación']),
    ciz(S, t, { gorunum }) {
      const a = S.w * 0.2, b = S.w - a, r = S.dar ? 34 : 49;
      const ortaX = S.w / 2;
      return hazne(S, a, 63, r, 83, 'basic') + hazne(S, b, 63, r, 83, 'clin')
        + S.t(a, 28, 'Central · V₁', orta) + S.t(b, 28, 'Periferia · V₂', orta)
        + kanal(S, [ [a+r, 94], [b-r, 94] ], 'accent', t, 0.26, gorunum === 'Distrib.')
        + kanal(S, [ [b-r, 125], [a+r, 125] ], 'clin', t, 0.26, gorunum === 'Retorno')
        + kanal(S, [ [a, 155], [a, 206] ], 'accent', t, 0.31, gorunum === 'Eliminación')
        + S.t(ortaX, 81, 'k₁₂ · X₁', orta) + S.t(ortaX, 152, 'k₂₁ · X₂', orta)
        + S.t(a+15, 189, 'k₁₀ · X₁', { c: 'b' }) + S.t(a, 237, 'Exterior', orta);
    },
    metin: ({ gorunum }) => ({
      'Distrib.': 'El fármaco que sale de V₁ pasa a V₂. Mientras la cantidad central disminuye a una velocidad −k₁₂X₁, este paso conserva la cantidad total del sistema. [[K3 s. 62–63]]',
      'Retorno': 'El fármaco de V₂ vuelve a V₁. La velocidad del aumento de la cantidad central viene dada por k₂₁X₂. [[K3 s. 63]]',
      'Eliminación': 'El fármaco sale del compartimento central y abandona el sistema. La cantidad total de fármaco disminuye a una velocidad k₁₀X₁. [[K3 s. 62–63]]',
    })[gorunum],
  });

  // Örnekleme penceresi ve katsayılar yalnız eğri biçimini belirler.
  const hizli = u => Math.log(0.72) - 8 * u;
  const terminal = u => Math.log(0.28) - 1.55 * u;
  const toplam = u => Math.log(Math.exp(hizli(u)) + Math.exp(terminal(u)));
  VIZ.a06b_faz = el => SEKIL.grafik(el, {
    ...boyGrafik, baslik: 'Curva total e ordenadas en el origen de los componentes en el descenso biexponencial',
    x: zaman, y: { min: -3.5, max: 0.55, ad: 'ln C' },
    secenek: secim('Componente analizado', ['Ambos comp.', 'Fase rápida', 'Fase terminal']),
    egriler: [
      { f: toplam, renk: 'accent', ad: 'ln C', adYer: 0.52 },
      { f: x => hizli(x) >= -3.5 ? hizli(x) : NaN, renk: 'clin', kesik: true, w: 2,
        goster: p => p.gorunum !== 'Fase terminal' },
      { f: terminal, renk: 'basic', kesik: true, w: 2, goster: p => p.gorunum !== 'Fase rápida' },
    ],
    ek(S, { gorunum }, X, Y) {
      const etiket = (v, ad, renk, ofset) => S.daire(X(0), Y(v), 3.5, { dolgu: renk, renk })
        + S.t(X(0)-5, Y(v)+ofset, ad, { a: 'end', c: 'k', renk });
      let s = etiket(0, 'ln C₀', 'accent', -4);
      if (gorunum !== 'Fase terminal') s += etiket(hizli(0), 'ln A', 'clin', 7)
        + S.t(X(0.23), Y(hizli(0.29)) + 20, '−α', { c: 'b', renk: 'clin' });
      if (gorunum !== 'Fase rápida') s += etiket(terminal(0), 'ln B', 'basic', 5)
        + S.t(X(0.75), Y(terminal(0.75)) + 23, '−β', { c: 'b', renk: 'basic' });
      return s;
    },
    okuma: ({ gorunum }) => ({
      'Ambos comp.': 'Primero se suman las concentraciones de los dos componentes y después se toma el logaritmo. La curva total parte del punto ln(A + B). [[K3 s. 63]]',
      'Fase rápida': 'La recta del componente rápido parte de ln A. La pendiente pronunciada (−α) indica el rápido descenso inicial. [[K3 s. 62–64]]',
      'Fase terminal': 'La recta del componente terminal parte de ln B. A medida que el componente rápido se reduce, la pendiente de la curva total se aproxima a −β. [[K3 s. 62–64]]',
    })[gorunum],
  });

  VIZ.a06b_hedef = el => SEKIL.sahne(el, {
    vb: [640, 360], vbDar: [380, 370], hareket: true,
    baslik: 'Los tres volúmenes cinéticos del propofol y el equilibrio sangre–cerebro',
    secenek: secim('Relación observada', ['Distrib.', 'Sitio de efecto']),
    ciz(S, t, { gorunum }) {
      const m = S.w / 2, a = S.w * 0.15, b = S.w - a, r = S.dar ? 29 : 40;
      const dagilim = gorunum === 'Distrib.';
      let s = S.t(m, 22, 'Infusión', orta)
        + kanal(S, [ [m, 32], [m, 62] ], 'basic', t, 0.4)
        + hazne(S, m, 72, r, 64, 'basic')
        + S.t(m, 167, 'V₁ · Central', orta)
        + hazne(S, a, 74, r, 62, 'clin') + hazne(S, b, 74, r, 62, 'clin')
        + S.t(a, 167, ['V₂ · Periferia', 'Rápido'], orta)
        + S.t(b, 167, ['V₃ · Periferia', 'Lento'], orta);
      for (const [x, yon, hiz] of [ [a, -1, 0.4], [b, 1, 0.12] ]) {
        const ic = m + yon*r, dis = x - yon*r;
        s += kanal(S, [ [ic, 101], [dis, 101] ], 'clin', t, hiz, dagilim)
          + kanal(S, [ [dis, 124], [ic, 124] ], 'clin', t, hiz, dagilim);
      }
      s += S.ok([ [m+r, 86], [m+r+16, 64], [b, 45] ], { renk: 'muted' })
        + S.t(b, 32, 'Eliminación', orta);
      // Basamak biçiminde plazma değişimine hacimsiz etki bölgesinin yanıtı.
      const x0 = S.dar ? 52 : 76, sag = S.w - 25, taban = 320, ust = 227;
      const X = u => x0 + (sag-x0) * u;
      const Y = u => taban - (taban-ust) * u;
      const yanit = u => -Math.expm1(-4.5*u);
      const iz = Array.from({ length: 71 }, (_, i) => [X(i/70), Y(yanit(i/70))]);
      s += S.t(x0, 210, 'Equilibrio sangre–cerebro', { c: 'b' })
        + S.cizgi([ [x0-8, taban], [sag, taban] ], { renk: 'muted', w: 1 })
        + S.cizgi([ [x0-8, taban], [x0, taban], [x0, ust], [sag, ust] ], { renk: 'basic', w: 2, kesik: true })
        + S.cizgi(iz, { renk: 'clin', w: 3 })
        + S.t(sag, ust - 8, 'Plasma', { a: 'end', renk: 'basic', c: 'k b' })
        + S.t(X(0.48), Y(yanit(0.48))+25, 'Sitio de efecto · kₑ₀', { c: 'k b', renk: 'clin' })
        + S.t(x0-15, (taban+ust)/2, 'Concentración', { a: 'middle', c: 'k', r: -90 })
        + S.t(sag, taban+23, 'Tiempo', { a: 'end', c: 'k' });
      if (!dagilim) {
        const u = (t % 6) / 6;
        s += S.cizgi([ [X(u), ust], [X(u), Y(yanit(u))] ], { renk: 'muted', kesik: true })
          + S.daire(X(u), ust, 4, { dolgu: 'basic' }) + S.daire(X(u), Y(yanit(u)), 5, { dolgu: 'clin' });
      }
      return s;
    },
    metin: ({ gorunum }) => gorunum === 'Distrib.'
      ? 'El fármaco entra en V₁ y se elimina desde él. El intercambio con V₂ es más rápido que con V₃. [[K3 s. 58]] [[K3 s. 64]]'
      : 'Cuando el nivel plasmático sube y se mantiene constante, la concentración en el sitio de efecto, que carece de volumen, se aproxima a ese nivel con retraso. La distancia vertical entre los dos marcadores es la diferencia de concentración. [[K3 s. 65]] Si el objetivo es la concentración plasmática, se sigue la concentración del compartimento central. Si el objetivo es la concentración en el sitio de efecto, se sigue la de ese sitio. [[K3 s. 64–65]]',
  });
})();
