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
      + S.t(X(0), 24, etiket, { c: 'b' }) + S.t(X(1), 226, 'Zaman', { a: 'end' });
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
    ...boyut, baslik: 'Bolus sonrası konsantrasyon, doğal logaritma ve başlangıç teğeti',
    secenek: secim('Görünüm', ['Zaman sabiti', 'Konsantrasyon', 'Doğal logaritma']),
    ciz(S, t, { gorunum }) {
      const log = gorunum === 'Doğal logaritma';
      const { X, Y, eksen, egri } = grafik(S, log ? 'ln C' : 'Plazma konsantrasyonu');
      let svg = eksen + egri(log ? u => 1 - 0.91 * u : u => Math.exp(-3 * u))
        + S.t(X(0) - 6, Y(1) + 4, log ? 'ln C₀' : 'C₀', { a: 'end' });
      if (log) return svg + S.t(X(0.53), Y(0.64), 'Eğim −k', { c: 'b' });
      if (gorunum === 'Zaman sabiti') {
        const x = X(1 / 3), y = Y(1 / Math.E);
        svg += S.cizgi([ [X(0), Y(1)], [x, Y(0)]], { renk: 'clin', kesik: true })
          + S.cizgi([ [X(0), y], [x, y], [x, Y(0)]], { renk: 'muted', kesik: true })
          + S.t(x + 10, y - 10, '%37', { c: 'b', renk: 'accent' })
          + S.daire(x, y, 4, { dolgu: 'accent' }) + S.t(x, 218, 'τ', orta)
          + S.t(X(0) - 5, y + 4, 'C₀/e', { a: 'end' });
      }
      return svg;
    },
    metin: ({ gorunum }) => ({
      'Konsantrasyon': 'Başlangıç noktasını izleyin: bolusla oluşan C₀’dan sonra konsantrasyon önce hızla, sonra giderek daha yavaş azalır. [[K3 s. 57–60]]',
      'Doğal logaritma': 'Zaman ekseni aynı kalır, düşey eksende ln C kullanıldığında eğri bir doğruya dönüşür. [[K3 s. 59–60]]',
      'Zaman sabiti': 'Başlangıç teğetinin zaman eksenini kestiği anda gerçek eğri hâlâ C₀/e düzeyindedir. [[K3 s. 61]]',
    })[gorunum],
  });

  const zaman = { min: 0, max: 1, ad: 'Zaman' };
  const boyGrafik = { vb: [640, 308], vbDar: [380, 310] };

  VIZ.a06b_infuzyon = el => SEKIL.grafik(el, {
    ...boyGrafik, baslik: 'Aynı ortalama ilaç girişinde konsantrasyon dalgalanması',
    x: zaman, y: { min: 0, max: 1.68, ad: 'Plazma konsantrasyonu' },
    secenek: secim('Bolus aralığı', ['Seyrek bolus', 'Sık bolus']),
    egriler: [{ f: x => -Math.expm1(-5 * x), renk: 'basic', w: 3 }],
    yatay: () => [{ y: 1, renk: 'muted' }],
    ek(S, { gorunum }, X, Y) {
      // Zaman ve konsantrasyon boyutsuz. Aralık kısalırken ortalama giriş sabit tutulur.
      const n = gorunum === 'Sık bolus' ? 12 : 5;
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
        + S.t(X(0.97), Y(1.64), 'Aralıklı bolus', { a: 'end', renk: 'clin', c: 'b k' })
        + S.t(X(0.97), Y(0.39), 'Sabit infüzyon', { a: 'end', renk: 'basic', c: 'b k' });
    },
    okuma: ({ gorunum }) => (gorunum === 'Sık bolus'
      ? 'Çizimde ortalama giriş aynı kalır. Bolus aralığı kısaldıkça tepe ile çukur birbirine yaklaşır.'
      : 'Her bolus plazma düzeyini bir basamak yükseltir. İki doz arasında düzey üstel olarak düşer.')
      + ' [[K3 s. 59–60]] Sabit infüzyon eğrisi, giriş ile çıkışın eşitlendiği Cₛₛ düzeyine yaklaşır. [[K3 s. 60–61]]',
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
    baslik: 'İki kinetik hacim arasında ilaç hareketi ve santral çıkış',
    secenek: secim('İzlenen yol', ['Dağılım', 'Geri dönüş', 'Eliminasyon']),
    ciz(S, t, { gorunum }) {
      const a = S.w * 0.2, b = S.w - a, r = S.dar ? 34 : 49;
      const ortaX = S.w / 2;
      return hazne(S, a, 63, r, 83, 'basic') + hazne(S, b, 63, r, 83, 'clin')
        + S.t(a, 28, 'Santral · V₁', orta) + S.t(b, 28, 'Perifer · V₂', orta)
        + kanal(S, [ [a+r, 94], [b-r, 94] ], 'accent', t, 0.26, gorunum === 'Dağılım')
        + kanal(S, [ [b-r, 125], [a+r, 125] ], 'clin', t, 0.26, gorunum === 'Geri dönüş')
        + kanal(S, [ [a, 155], [a, 206] ], 'accent', t, 0.31, gorunum === 'Eliminasyon')
        + S.t(ortaX, 81, 'k₁₂ · X₁', orta) + S.t(ortaX, 152, 'k₂₁ · X₂', orta)
        + S.t(a+15, 189, 'k₁₀ · X₁', { c: 'b' }) + S.t(a, 237, 'Vücut dışı', orta);
    },
    metin: ({ gorunum }) => ({
      'Dağılım': 'V₁’den çıkan ilaç V₂’ye katılır. Santral miktar −k₁₂X₁ hızıyla azalırken bu geçiş sistemdeki toplam miktarı korur. [[K3 s. 62–63]]',
      'Geri dönüş': 'V₂’deki ilaç V₁’e döner. Santral miktardaki artışın hızı k₂₁X₂ ile verilir. [[K3 s. 63]]',
      'Eliminasyon': 'İlaç santral hazneden sistem dışına çıkar. Toplam ilaç miktarı k₁₀X₁ hızında azalır. [[K3 s. 62–63]]',
    })[gorunum],
  });

  // Örnekleme penceresi ve katsayılar yalnız eğri biçimini belirler.
  const hizli = u => Math.log(0.72) - 8 * u;
  const terminal = u => Math.log(0.28) - 1.55 * u;
  const toplam = u => Math.log(Math.exp(hizli(u)) + Math.exp(terminal(u)));
  VIZ.a06b_faz = el => SEKIL.grafik(el, {
    ...boyGrafik, baslik: 'Bi-üstel azalmada toplam eğri ve bileşenlerin kesişimleri',
    x: zaman, y: { min: -3.5, max: 0.55, ad: 'ln C' },
    secenek: secim('İncelenen bileşen', ['İki bileşen', 'Hızlı faz', 'Terminal faz']),
    egriler: [
      { f: toplam, renk: 'accent', ad: 'ln C', adYer: 0.52 },
      { f: x => hizli(x) >= -3.5 ? hizli(x) : NaN, renk: 'clin', kesik: true, w: 2,
        goster: p => p.gorunum !== 'Terminal faz' },
      { f: terminal, renk: 'basic', kesik: true, w: 2, goster: p => p.gorunum !== 'Hızlı faz' },
    ],
    ek(S, { gorunum }, X, Y) {
      const etiket = (v, ad, renk, ofset) => S.daire(X(0), Y(v), 3.5, { dolgu: renk, renk })
        + S.t(X(0)-5, Y(v)+ofset, ad, { a: 'end', c: 'k', renk });
      let s = etiket(0, 'ln C₀', 'accent', -4);
      if (gorunum !== 'Terminal faz') s += etiket(hizli(0), 'ln A', 'clin', 7)
        + S.t(X(0.23), Y(hizli(0.29)) + 20, '−α', { c: 'b', renk: 'clin' });
      if (gorunum !== 'Hızlı faz') s += etiket(terminal(0), 'ln B', 'basic', 5)
        + S.t(X(0.75), Y(terminal(0.75)) + 23, '−β', { c: 'b', renk: 'basic' });
      return s;
    },
    okuma: ({ gorunum }) => ({
      'İki bileşen': 'Önce iki bileşenin konsantrasyonları toplanır, sonra logaritma alınır. Toplam eğri ln(A + B) noktasından başlar. [[K3 s. 63]]',
      'Hızlı faz': 'Hızlı bileşenin doğrusu ln A’dan başlar. Dik eğim (−α), erken dönemdeki hızlı düşüşü gösterir. [[K3 s. 62–64]]',
      'Terminal faz': 'Terminal bileşenin doğrusu ln B’den başlar. Hızlı bileşen küçüldükçe toplam eğrinin eğimi −β’ya yaklaşır. [[K3 s. 62–64]]',
    })[gorunum],
  });

  VIZ.a06b_hedef = el => SEKIL.sahne(el, {
    vb: [640, 360], vbDar: [380, 370], hareket: true,
    baslik: 'Propofolün üç kinetik hacmi ve kan–beyin dengelenmesi',
    secenek: secim('İzlenen ilişki', ['Dağılım', 'Etki bölgesi']),
    ciz(S, t, { gorunum }) {
      const m = S.w / 2, a = S.w * 0.15, b = S.w - a, r = S.dar ? 29 : 40;
      const dagilim = gorunum === 'Dağılım';
      let s = S.t(m, 22, 'İnfüzyon', orta)
        + kanal(S, [ [m, 32], [m, 62] ], 'basic', t, 0.4)
        + hazne(S, m, 72, r, 64, 'basic')
        + S.t(m, 167, 'V₁ · Santral', orta)
        + hazne(S, a, 74, r, 62, 'clin') + hazne(S, b, 74, r, 62, 'clin')
        + S.t(a, 167, ['V₂ · Perifer', 'Hızlı'], orta)
        + S.t(b, 167, ['V₃ · Perifer', 'Yavaş'], orta);
      for (const [x, yon, hiz] of [ [a, -1, 0.4], [b, 1, 0.12] ]) {
        const ic = m + yon*r, dis = x - yon*r;
        s += kanal(S, [ [ic, 101], [dis, 101] ], 'clin', t, hiz, dagilim)
          + kanal(S, [ [dis, 124], [ic, 124] ], 'clin', t, hiz, dagilim);
      }
      s += S.ok([ [m+r, 86], [m+r+16, 64], [b, 45] ], { renk: 'muted' })
        + S.t(b, 32, 'Eliminasyon', orta);
      // Basamak biçiminde plazma değişimine hacimsiz etki bölgesinin yanıtı.
      const x0 = S.dar ? 52 : 76, sag = S.w - 25, taban = 320, ust = 227;
      const X = u => x0 + (sag-x0) * u;
      const Y = u => taban - (taban-ust) * u;
      const yanit = u => -Math.expm1(-4.5*u);
      const iz = Array.from({ length: 71 }, (_, i) => [X(i/70), Y(yanit(i/70))]);
      s += S.t(x0, 210, 'Kan–beyin dengelenmesi', { c: 'b' })
        + S.cizgi([ [x0-8, taban], [sag, taban] ], { renk: 'muted', w: 1 })
        + S.cizgi([ [x0-8, taban], [x0, taban], [x0, ust], [sag, ust] ], { renk: 'basic', w: 2, kesik: true })
        + S.cizgi(iz, { renk: 'clin', w: 3 })
        + S.t(sag, ust - 8, 'Plazma', { a: 'end', renk: 'basic', c: 'k b' })
        + S.t(X(0.48), Y(yanit(0.48))+25, 'Etki bölgesi · kₑ₀', { c: 'k b', renk: 'clin' })
        + S.t(x0-15, (taban+ust)/2, 'Konsantrasyon', { a: 'middle', c: 'k', r: -90 })
        + S.t(sag, taban+23, 'Zaman', { a: 'end', c: 'k' });
      if (!dagilim) {
        const u = (t % 6) / 6;
        s += S.cizgi([ [X(u), ust], [X(u), Y(yanit(u))] ], { renk: 'muted', kesik: true })
          + S.daire(X(u), ust, 4, { dolgu: 'basic' }) + S.daire(X(u), Y(yanit(u)), 5, { dolgu: 'clin' });
      }
      return s;
    },
    metin: ({ gorunum }) => gorunum === 'Dağılım'
      ? 'İlaç V₁’e girer ve buradan elimine edilir. V₂ ile alışveriş V₃ ile alışverişten daha hızlıdır. [[K3 s. 58]] [[K3 s. 64]]'
      : 'Plazma düzeyi yükselip sabit kaldığında hacimsiz etki bölgesi bu düzeye gecikmeyle yaklaşır. İki işaret arasındaki düşey uzaklık konsantrasyon farkıdır. [[K3 s. 65]] Plazma hedefinde izlenen konsantrasyon santral kompartımana, etki hedefinde etki bölgesine aittir. [[K3 s. 64–65]]',
  });
})();
