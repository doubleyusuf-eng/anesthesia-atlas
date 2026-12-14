(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const secim = (ad, degerler) => ({ id: 'secili', ad, liste: degerler.map(ad => ({ d: ad, ad })) });
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.fk15b_beer = el => SEKIL.grafik(el, {
    baslik: 'Luz transmitida según el espesor óptico', vb: [600, 310], vbDar: [350, 265],
    x: { min: 0, max: 3, ad: 'Espesor óptico (εcd)', adimlar: [0, 1, 2, 3] },
    y: { min: 0, max: 1, ad: 'Transmitancia (I₁/I₀)', adimlar: [0, 0.5, 1] },
    param: [{ id: 'a', ad: 'Espesor óptico (εcd)', min: 0, max: 3, adim: 0.1, deger: 1 }],
    egriler: [{ f: a => Math.exp(-a), renk: 'accent' }],
    dikey: p => [{ x: p.a }], noktalar: p => [{ x: p.a, y: Math.exp(-p.a) }],
    okuma: p => 'I₁/I₀ = e<sup>−' + p.a.toLocaleString('tr') + '</sup> = ' + Math.exp(-p.a).toFixed(3).replace('.', ',') + ' (redondeado). [[K6 s. 268]]',
  });

  // Şekil 15.9'un ölçeği ve ana dönüm bölgeleri. Ordinatlar yaklaşık
  // logaritmik çizim değerleridir, ölçüm veya kalibrasyon verisi değildir.
  const spektralBolgeler = [
    // nm, log₁₀ ε (deoksiHb), log₁₀ ε (oksiHb)
    [600, 3.58, 3.00], [625, 3.04, 2.34], [675, 2.84, 1.99],
    [690, 2.77, 1.97], [730, 2.53, 2.06], [758, 2.63, 2.15],
    [790, 2.37, 2.28], [805, 2.33, 2.33], [850, 2.31, 2.45],
    [920, 2.35, 2.50], [950, 2.26, 2.49], [1000, 1.85, 2.45],
  ];
  function spektrum(x, sutun) {
    const d = spektralBolgeler;
    let i = 0;
    while (i < d.length - 2 && x > d[i + 1][0]) i++;
    const egim = j => (d[j + 1][sutun] - d[j][sutun]) / (d[j + 1][0] - d[j][0]);
    const teget = j => {
      if (!j) return egim(0);
      if (j === d.length - 1) return egim(j - 1);
      const sol = egim(j - 1), sag = egim(j);
      return sol * sag <= 0 ? 0 : 2 * sol * sag / (sol + sag);
    };
    const h = d[i + 1][0] - d[i][0], u = (x - d[i][0]) / h, v = 1 - u;
    return v * v * ((1 + 2 * u) * d[i][sutun] + u * h * teget(i))
      + u * u * ((3 - 2 * u) * d[i + 1][sutun] - v * h * teget(i + 1));
  }
  VIZ.fk15b_spektrum = el => SEKIL.grafik(el, {
    baslik: 'Espectro de extinción molar de la hemoglobina', vb: [600, 310], vbDar: [350, 285],
    x: { min: 600, max: 1000, ad: 'Long. de onda (nm)', adimlar: [600, 700, 805, 900, 1000] },
    y: { min: 1, max: 4, ad: 'ε (cm⁻¹ M⁻¹)' },
    param: [{ id: 'dalga', ad: 'Long. de onda', min: 600, max: 1000, adim: 1, deger: 805, birim: 'nm' }],
    bolgeler: () => [{ x1: 650, x2: 670 }, { x1: 940, x2: 960 }],
    egriler: [{ f: x => spektrum(x, 1), renk: 'basic', kesik: true }, { f: x => spektrum(x, 2), renk: 'clin' }],
    ek: (S, p, X, Y) => ['10¹', '10²', '10³', '10⁴'].map((ad, i) =>
      S.t(X(600) - 5, Y(i + 1) + 4, ad, { a: 'end', c: 'k m' })).join('')
      + S.t(X(699), Y(3.02), 'DesoxiHb', { c: 'k b', renk: 'basic' })
      + S.t(X(860), Y(2.69), 'OxiHb', { c: 'k b', renk: 'clin' }),
    dikey: p => [{ x: p.dalga }],
    noktalar: p => [1, 2].map(sutun => ({ x: p.dalga, y: spektrum(p.dalga, sutun), renk: sutun === 1 ? 'basic' : 'clin' })),
    okuma: p => p.dalga === 805 ? 'A 805 nm, los coeficientes de extinción molar de las dos especies son iguales. [[K6 s. 269]]'
      : p.dalga < 805 ? 'En el lado rojo del cruce, la desoxihemoglobina absorbe con más intensidad. [[K6 s. 269]]'
        : 'Pasado el cruce, a igual concentración, la desoxihemoglobina deja pasar más luz. [[K6 s. 269]]',
  });

  VIZ.fk15b_prob = el => SEKIL.cizim(el, {
    baslik: 'Camino óptico de la sonda de dedo', giris: 'Localice la fuente, el tejido que atraviesa la luz y el detector situado enfrente. [[K6 s. 270–271]]',
    gorunumler: [{ ad: 'Corte lateral', resim: '../img/fizik/15b-prob.webp', en: 1024, boy: 512, noktalar: [
      nokta(443, 179, 'Fuente de luz', 'La fuente ilumina el dedo con luz roja e infrarroja. [[K6 s. 270]]'),
      nokta(437, 276, 'Dedo', 'En la sístole aumenta el volumen de sangre en arterias y arteriolas. [[K6 s. 271]]'),
      nokta(445, 364, 'Fotodetector', 'El fotodetector capta la luz que atraviesa el dedo. [[K6 s. 270–271]]'),
      nokta(940, 264, 'Conexión al monitor', 'Junto con la saturación estimada, el monitor también puede mostrar la frecuencia cardíaca. [[K6 s. 270]]'),
    ] }],
  });

  VIZ.fk15b_prob3b = el => {
    const param = { id: 'kalinlik', ad: 'Espesor óptico (εcd) en la banda seleccionada', min: 0, max: 3, adim: 0.1, deger: 1 };
    const secenek = secim('LED activo', ['Rojo', 'Infrarrojo']);
    return SEKIL.uc(el, {
      baslik: 'Dos canales ópticos en la sonda de dedo', hareket: false,
      gorus: { target: [0, 0.33, 0], dist: 2.22, theta: -0.31, phi: 1.38, fitAspect: 1.3 },
      param: [param], secenek,
      kur(K, G, A) {
        const { THREE, MAT, put, cylG, rbox, std } = K;
        const deri = std(0xd98c67, 0.65, 0, { transparent: true, opacity: 0.52, depthWrite: false });
        const parmak = K.lathe([ [0, -0.57], [0.153, -0.57], [0.15, -0.24], [0.143, 0.06], [0.135, 0.24], [0.11, 0.32], [0.068, 0.36], [0, 0.38] ], deri);
        put(G, parmak, 0, 0.33, 0, 0, 0, -Math.PI / 2);
        parmak.scale.z = 1.14;
        const kure = new THREE.SphereGeometry(1, 28, 18);
        const tirnak = put(G, new THREE.Mesh(kure, std(0xf4d5cc, 0.45)), 0.19, 0.451, 0);
        tirnak.scale.set(0.12, 0.017, 0.095);
        for (const [y, z, radius, color] of [ [0.33, 0.058, 0.03, 0xb82e41], [0.30, -0.068, 0.035, 0x536ba5] ]) {
          put(G, new THREE.Mesh(cylG(radius, radius, 0.85), std(color)), -0.115, y, z, 0, 0, Math.PI / 2);
        }
        for (const y of [0.105, 0.555]) {
          put(G, rbox(0.88, 0.071, 0.30, 0.022, MAT.shell), 0.105, y, 0);
          put(G, rbox(0.62, 0.028, 0.24, 0.009, MAT.rubber), -0.02, y + (y < 0.3 ? 0.046 : -0.046), 0);
        }
        for (const [y, rz] of [ [0.422, 0.35], [0.233, -0.35] ]) {
          put(G, rbox(0.092, 0.27, 0.20, 0.019, MAT.shell2), 0.47, y, 0, 0, 0, rz);
        }
        put(G, new THREE.Mesh(cylG(0.063, 0.063, 0.23), MAT.chrome), 0.506, 0.33, 0, Math.PI / 2);
        put(G, new THREE.Mesh(cylG(0.025, 0.025, 0.24), MAT.rubber), 0.644, 0.33, 0, 0, 0, Math.PI / 2);
        put(G, rbox(0.24, 0.022, 0.13, 0.007, std(0x243951, 0.2)), -0.055, 0.169, 0.058);
        const kanallar = [0xff463d, 0xb375ef].map((color, i) => {
          const x = -0.115 + i * 0.115;
          const lens = put(G, new THREE.Mesh(kure, std(color)), x, 0.487, 0.058);
          lens.scale.set(0.026, 0.017, 0.026);
          // Katmanlar boyunca üstel sönüm. Her çiftten yalnız seçilen LED parlar.
          return Array.from({ length: 16 }, (_, k) => {
            const mat = new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false, toneMapped: false });
            return put(G, new THREE.Mesh(cylG(0.016, 0.016, 0.020, 20), mat), x, 0.477 - k * 0.0192, 0.058);
          });
        });
        A.etiket('Par de LED', [-0.055, 0.665, 0.058]);
        A.etiket('Fotodetector', [-0.055, 0.035, 0.18]);
        return { upd(dt, t, p) {
          kanallar.forEach((demet, i) => demet.forEach((parca, k) => {
            parca.visible = i === (p.secili === 'Rojo' ? 0 : 1);
            parca.material.opacity = 0.95 * Math.exp(-p.kalinlik * k / (demet.length - 1));
          }));
        } };
      },
      yedek(kutu) {
        const resim = document.createElement('div');
        resim.className = 'fk15b-yedek';
        resim.innerHTML = '<img src="../img/fizik/15b-prob.webp" alt="Dos LED en la parte superior de la pinza y un fotodetector común abajo"><span></span>';
        kutu.append(resim);
        function guncelle() {
          const k = +el.querySelector('input[data-k]').value;
          const kizil = el.querySelector('.seg button[aria-pressed="true"]')?.dataset.s === 'Rojo';
          const renk = kizil ? '224,54,43' : '155,86,214';
          const yol = resim.querySelector('span');
          yol.style.left = (kizil ? 41.8 : 45.2) + '%';
          yol.style.background = 'linear-gradient(rgb(' + renk + '),rgba(' + renk + ',' + Math.exp(-k) + '))';
        }
        guncelle();
        el.addEventListener('input', guncelle);
        el.addEventListener('click', guncelle);
      },
      metin: p => (p.secili === 'Rojo' ? 'LED rojo (650–670 nm)' : 'LED infrarrojo (940–960 nm)') + ' seleccionado. [[K6 s. 270]] Con este espesor óptico, la fracción de luz transmitida I₁/I₀ = ' + Math.exp(-p.kalinlik).toFixed(3).replace('.', ',') + '. [[K6 s. 268]]',
    });
  };

  // Damarın boyuna kesiti ile geçen ışık eğrisinin imleci aynı fazdan hesaplanır.
  const genisleme = faz => Math.pow(Math.sin(Math.PI * faz), 2) * Math.pow(1 - faz, 3) * 4;
  function damarPaneli(S, faz) {
    const r = 12 + 12 * genisleme(faz);
    const duvar = (y, alt) => `M16 ${y} Q65 ${y - 4} 116 ${y} T208 ${y} v${alt} Q163 ${y + alt + 4} 116 ${y + alt} T16 ${y + alt} Z`;
    return S.t(16, 20, 'Arteria · corte longit.', { c: 'b' })
      + S.kutu(16, 47, 192, 100, { dolgu: 'warn-soft', r: 16 })
      + `<path d="${duvar(96 - r, 2 * r)}" fill="var(--crit-soft)" stroke="var(--crit)" stroke-width="3"/>`
      + [34, 64, 140, 174, 194].map((x, i) => {
        const y = 96 + Math.sin(i * 3 + faz * 2 * Math.PI) * (r - 5);
        return `<g transform="translate(${x} ${y}) rotate(-14)"><ellipse rx="8" ry="4" fill="var(--crit)"/><ellipse rx="4" ry="1.4" fill="var(--crit-soft)"/></g>`;
      }).join('')
      + S.kutu(88, 36, 42, 12, { dolgu: 'ink', r: 4 })
      + S.kutu(88, 146, 42, 12, { dolgu: 'ink', r: 4 })
      + S.cizgi([ [109, 48], [109, 146] ], { renk: 'warn', w: 4 })
      + S.ok([ [109, 96 - r], [109, 96 + r] ], { renk: 'crit', cift: true })
      + S.t(138, 44, 'LED', { c: 'k' }) + S.t(138, 158, 'Detector', { c: 'k' });
  }
  VIZ.fk15b_nabiz = el => SEKIL.sahne(el, {
    baslik: 'Lumen arterial y variación de la luz transmitida con el tiempo', vb: [570, 185], vbDar: [330, 320],
    hareket: true, sure: 5, secenek: secim('Ciclo cardíaco', ['Ciclo', 'Sístole', 'Diástole']),
    ciz(S, t, p) {
      const faz = p.secili === 'Sístole' ? 0.31 : p.secili === 'Diástole' ? 0 : t / 5;
      const x0 = S.dar ? 26 : 253, y0 = S.dar ? 207 : 49, w = S.w - x0 - 18;
      const y = f => y0 + 10 + genisleme(f) * 72;
      const iz = Array.from({ length: 161 }, (_, i) => [x0 + w * i / 160, y((i / 80) % 1)]);
      const x = x0 + w * (1 + faz) / 2;
      return `<g transform="translate(${S.dar ? 40 : 0} 0)">${damarPaneli(S, faz)}</g>`
        + S.t(x0, y0 - 14, 'Luz que llega al detector', { c: 'b' })
        + S.cizgi([ [x0, y0], [x0, y0 + 80], [x0 + w, y0 + 80] ], { renk: 'muted', w: 1 })
        + S.cizgi(iz, { renk: 'basic', w: 3 })
        + S.cizgi([ [x, y0], [x, y0 + 80] ], { renk: 'muted', kesik: true, w: 1 })
        + S.daire(x, y(faz), 5, { renk: 'paper', dolgu: 'basic' })
        + S.t(x0 + w, y0 + 99, 'Tiempo →', { a: 'end', c: 'k' });
    },
    metin: p => p.secili === 'Diástole' ? 'En la diástole, el camino dentro de la sangre se acorta y llega más luz al detector. [[K6 s. 271]]'
      : 'En la sístole, la arteria se dilata. Al alargarse el camino dentro de la sangre, llega menos luz al detector. [[K6 s. 271]]',
  });

  VIZ.fk15b_nirs = el => SEKIL.cizim(el, {
    baslik: 'NIRS en la frente', giris: 'Examine la posición de la fuente y de los dos detectores respecto a la corteza. [[K6 s. 272]]',
    gorunumler: [{ ad: 'Frente en corte', resim: '../img/fizik/15b-nirs.webp', en: 1024, boy: 437, noktalar: [
      nokta(213, 177, 'Fuente de infrarrojo cercano', 'La fuente de la frente ilumina el tejido cortical. [[K6 s. 272]]'),
      nokta(521, 185, 'Primer detector', 'El detector de la superficie de la piel recibe la luz retrodispersada por el cerebro. [[K6 s. 272]]'),
      nokta(797, 186, 'Segundo detector', 'Ambos detectores están en la misma superficie que la fuente, a unos pocos centímetros de ella. [[K6 s. 272]]'),
      nokta(516, 362, 'Corteza cerebral', 'La sangre arterial y la venosa contribuyen a la señal procedente del tejido situado bajo la sonda. [[K6 s. 272]]'),
    ] }],
  });

  function kuvet(S, t, olcum) {
    const hucreler = Array.from({ length: 10 }, (_, i) => {
      const x = 77 + (i % 3) * 14 + Math.sin(i + t * 3) * 2;
      const y = 109 + Math.floor(i / 3) * 12 + Math.cos(i + t * 3) * 2;
      return `<g transform="translate(${x} ${y}) rotate(${i * 14})"><ellipse rx="5.7" ry="3.4" fill="var(--crit)"/><ellipse rx="2.8" ry="1.2" fill="var(--crit-soft)"/></g>`;
    }).join('');
    return S.t(12, 21, 'Muestra de sangre', { c: 'b' })
      + S.t(13, 50, '100 µL', { c: 'k' })
      + '<path d="M72 32h40v8l-13 14v12H85V54L72 40Z" fill="var(--chip)" stroke="var(--muted)" stroke-width="2"/>'
      + '<path d="M67 77v79q0 7 7 7h39q6 0 6-7V77" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="3"/>'
      + '<path d="M71 99q18 4 44 0v58H71Z" fill="var(--crit-soft)" stroke="var(--crit)"/>'
      + (olcum ? '' : hucreler)
      + S.kutu(72, 166, 42, 10, { r: 3, dolgu: 'muted' })
      + S.t(93, 202, 'Cubeta', orta)
      + (olcum ? '' : [0, 1, 2].map(i => {
        const y = 160 - ((t * 16 + i * 8) % 24);
        return `<path d="M75 ${y}q17 -9 36 0" stroke="var(--accent)" fill="none"/>`;
      }).join(''));
  }
  function optikTezgah(S, t) {
    // Lambadan geçen ışık lif içinde kıvrılır. Ağdan sonra yollar ayrı alıcılarda biter.
    const lif = [ [118, 124], [141, 124], [153, 121], [165, 109], [177, 97], [188, 94], [210, 94] ];
    const renkler = ['ok', 'warn', 'crit', 'clin'];
    let svg = S.t(204, 21, 'Espectrómetro', { c: 'b' })
      + '<path d="M179 62q0-12 12-12h118q12 0 12 12v94q0 10-10 10H189q-10 0-10-10Z" fill="var(--chip)" stroke="var(--line)" stroke-width="2"/>'
      + S.cizgi(lif, { renk: 'muted', w: 8 }) + S.cizgi(lif, { renk: 'basic-soft', w: 4 })
      + S.akis(lif, t, { renk: 'warn', r: 2.8, n: 4 })
      + S.t(145, 151, 'Fibra', { c: 'k', a: 'middle' })
      + S.cizgi([ [27, 124], [117, 124] ], { renk: 'warn', w: 4 })
      + S.akis([ [29, 124], [116, 124] ], t, { renk: 'warn', n: 4, r: 2.6 })
      + '<path d="M14 111q18-13 22 8v10q-4 19-22 8Z" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="2"/><path d="M10 113v23m-4-20v17m8-9h7l2-5 3 9 3-5h5" fill="none" stroke="var(--ink)" stroke-width="2"/>'
      + S.t(8, 159, 'Lámpara', { c: 'k' })
      + S.cizgi([ [210, 94], [231, 94] ], { renk: 'warn', w: 4 })
      + S.kutu(226, 69, 9, 49, { r: 1, dolgu: 'paper', renk: 'muted' });
    for (let y = 72; y < 115; y += 4) svg += S.cizgi([ [226, y + 2], [235, y] ], { renk: 'muted', w: 1 });
    renkler.forEach((renk, i) => {
      const y = 70 + i * 19, isin = [ [235, 94], [284, y] ];
      svg += S.cizgi(isin, { renk, w: 2.4 }) + S.akis(isin, t, { renk, n: 2, r: 2.5 })
        + S.kutu(285, y - 8, 9, 16, { r: 1, dolgu: 'ink' });
    });
    return svg + S.t(224, 148, 'Red', { c: 'k', a: 'middle' }) + S.t(286, 148, 'Matriz', { c: 'k', a: 'middle' });
  }
  VIZ.fk15b_co = el => SEKIL.sahne(el, {
    baslik: 'Preparación de la muestra y medición óptica en la cooximetría', vb: [445, 245], vbDar: [330, 216],
    hareket: true, secenek: secim('Funcionamiento', ['Medición óptica', 'Hemólisis']),
    ciz(S, t, p) {
      const olcum = p.secili === 'Medición óptica';
      const detay = S.t(161, 46, 'Hemólisis por ultrasonidos', { c: 'b' })
        + S.daire(191, 105, 39, { dolgu: 'crit-soft', renk: 'crit' })
        + '<path d="M172 108c-9-14 12-27 27-18m6 8c13 14-9 29-23 21m-1-12q8-11 17-5" stroke="var(--crit)" stroke-width="4" fill="none"/>'
        + Array.from({length: 14}, (_, i) => {
          const u = (i / 14 + t * 0.2) % 1;
          return S.daire(212 + u * 90, 105 + Math.sin(i * 2) * (8 + 18 * u), 2, { dolgu: 'crit', renk: 'crit' });
        }).join('')
        + S.t(192, 169, 'Eritrocito', { c: 'k', a: 'middle' }) + S.t(280, 169, 'Plasma', { c: 'k', a: 'middle' });
      return `<g transform="translate(${S.dar ? 0 : 34} 4) scale(${S.dar ? 1 : 1.14})">${kuvet(S, t, olcum)}${olcum ? optikTezgah(S, t) : detay}</g>`;
    },
    metin: p => p.secili === 'Hemólisis' ? 'En la sangre heparinizada que pasa del puerto de entrada a la cubeta, los ultrasonidos rompen los eritrocitos. El contenido celular se mezcla con el plasma. [[K6 s. 273]]'
      : 'La luz de la lámpara halógena atraviesa la muestra hemolizada. La fibra óptica lleva la luz a la red de difracción. A partir de las intensidades que mide por separado la matriz de detectores, el ordenador calcula las concentraciones de las formas de hemoglobina. [[K6 s. 273]]',
  });
})();
