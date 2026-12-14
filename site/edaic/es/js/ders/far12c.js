(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, entries) => ({ id: 'kip', ad, liste: entries.map(([d, ad]) => ({ d, ad })) });
  const orta = { a: 'middle', c: 'b' };
  const yol = (S, d, renk, dolgu = 'none', w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const grup = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`;

  function zar(S, y, bosluk) {
    let out = '';
    for (let x = 14; x < S.w - 8; x += 16) {
      if (Math.abs(x - S.w / 2) < bosluk) continue;
      for (const yon of [1, -1]) {
        const h = yon === 1 ? y : y + 46;
        out += grup(x, h, `<g transform="scale(1 ${yon})">` +
          yol(S, 'M-2 4l-2 7 3 4 -2 6 M2 4l3 7 -2 4 2 5', 'basic') +
          S.daire(0, 0, 5, { renk: 'basic', dolgu: 'basic-soft' }) + '</g>');
      }
    }
    return out;
  }

  VIZ.a12c_blok = el => SEKIL.sahne(el, {
    baslik: 'Competencia entre la acetilcolina y el relajante por el sitio de unión α',
    vb: [640, 259], vbDar: [360, 259], hareket: true, sure: 5,
    secenek: sec('Molécula unida', [ ['ilac', 'Relajante'], ['ach', 'Acetilcolina'] ]),
    ciz(S, t, p) {
      const x = S.w / 2, ilac = p.kip === 'ilac';
      const u = Math.min(1, t / 2.2);
      const rakip = 18 * Math.sin(Math.PI * t / 5);
      const ligand = (dx, dy, buyuk) => grup(x + dx, dy,
        (buyuk ? yol(S, 'M-43 -2l6 -10 13 0 6 10 -6 10 -13 0z M-18 -2l7 -5 8 6', 'clin', 'clin-soft') :
          yol(S, 'M-23 -6l7 7 7 -6 8 5', 'basic')) +
        S.daire(0, 0, 8, { renk: buyuk ? 'clin' : 'basic', dolgu: buyuk ? 'clin-soft' : 'basic-soft' }) +
        S.t(0, 5, '+', { a: 'middle', renk: buyuk ? 'clin' : 'basic' }));
      let svg = zar(S, 150, 64);
      // The concave extracellular pocket is continuous with the membrane-spanning subunit.
      const parca = 'M-56 134Q-74 116 -64 93Q-62 83 -53 83Q-52 99 -43 99Q-32 99 -32 83Q-16 75 -9 93Q-3 105 -8 124L-15 151L-9 197Q-13 210 -25 201L-32 162L-40 198Q-47 209 -51 197L-46 153Z';
      svg += grup(x, 0, yol(S, parca, 'basic', 'basic-soft') +
        `<g transform="scale(-1 1)">${yol(S, parca, 'basic', 'basic-soft')}</g>` +
        S.t(-42, 130, 'α', orta));
      svg += ligand(-93 + 50 * u, 46 + 44 * u, ilac);
      svg += ligand(44 - rakip, 47 + rakip, !ilac);
      return svg + S.t(x - 66, 23, ilac ? 'Relajante' : 'ACh', orta) +
        S.t(x + 52, 23, ilac ? 'ACh' : 'Relajante', orta) +
        S.t(x, 238, 'Membrana muscular postsináptica', orta);
    },
    metin: p => (p.kip === 'ilac' ? 'Cuando el grupo amonio cuaternario del relajante se une a la subunidad α, disminuye el efecto de la ACh.' :
      'La ACh y el relajante compiten por el mismo sitio de unión.') + ' [[K3 s. 191]] Para detectar el bloqueo con el estimulador de nervio periférico, la ocupación de receptores debe superar el 70%. [[K3 s. 192]]'
  });

  VIZ.a12c_potasyum = el => SEKIL.sahne(el, {
    baslik: 'Potasio extracelular, potencial de reposo e intensidad del bloqueo',
    vb: [640, 300], vbDar: [360, 300],
    secenek: sec('Nivel de potasio', [ ['az', 'Hipopotasemia aguda'], ['cok', 'Hiperpotasemia'] ]),
    ciz(S, t, p) {
      const az = p.kip === 'az', w = S.w, x = w * .55, y = az ? 126 : 55;
      let svg = S.t(16, 26, 'K⁺ extracelular', { c: 'b' });
      for (let i = 0; i < (az ? 2 : 6); i++) {
        svg += S.t(20 + (i % 3) * w * .105, 52 + Math.floor(i / 3) * 21, 'K⁺', { renk: 'basic' });
      }
      svg += `<svg x="5" y="82" width="${w * .41}" height="60">${zar(S, 5, 0)}</svg>` +
        S.t(16, 169, 'Fibra muscular', { c: 'm' }) +
        S.t(w - 15, 26, 'Potencial de membrana', { a: 'end', c: 'b' }) +
        S.cizgi([ [x, 92], [w - 20, 92] ], { renk: 'muted', kesik: true }) +
        S.cizgi([ [x, 92], [x + 21, 92], [x + 40, y], [w - 20, y] ], { renk: 'basic', w: 4 }) +
        S.t(w - 15, 169, az ? 'Más negativo' : 'Menos negativo', { a: 'end', renk: 'basic' });
      for (const [i, ad] of ['No despolarizante', 'Despolarizante'].entries()) {
        const cx = w * (i ? .75 : .25), guclu = i ? !az : az;
        svg += S.t(cx, 213, ad, orta) + S.ok([ [cx, guclu ? 257 : 230], [cx, guclu ? 230 : 257] ], { renk: 'clin', w: 4 }) +
          S.t(cx, 284, guclu ? 'Mayor bloqueo' : 'Menor bloqueo', { a: 'middle', renk: 'clin' });
      }
      return svg;
    },
    metin: p => (p.kip === 'az' ? 'En la hipopotasemia aguda el potencial de reposo se hace más negativo y el bloqueo no despolarizante se potencia.' :
      'En la hiperpotasemia el bloqueo despolarizante se potencia, mientras que el no despolarizante se debilita.') + ' [[K3 s. 194]]'
  });

  VIZ.a12c_doz = el => SEKIL.grafik(el, {
    baslik: 'Tiempo hasta las condiciones de intubación según la dosis de rocuronio',
    vb: [640, 245], vbDar: [360, 245],
    secenek: sec('Dosis de rocuronio', [ ['standart', '0,6 mg/kg'], ['yuksek', '0,9–1,2 mg/kg'] ]),
    x: { min: 0, max: 126, ad: 'Tiempo hasta las condiciones de intubación (s)', adimlar: [0, 60, 100, 120] },
    y: { min: 0, max: 3, ad: '' },
    ek(S, p, X, Y) {
      const satir = (y, ad, standart) => {
        const renk = (p.kip === 'standart') === standart ? 'clin' : 'muted';
        const v = standart ? 100 : 60;
        return S.t(X(0) + 6, Y(y) - 14, ad, { renk, c: 'b' }) +
          S.cizgi([ [X(0), Y(y)], [X(v), Y(y)] ], { renk, kesik: true, w: 1.5 }) +
          (standart ? S.cizgi([ [X(100), Y(y)], [X(120), Y(y)] ], { renk, w: 9 }) :
            S.daire(X(60), Y(y), 6, { renk, dolgu: renk }));
      };
      return satir(2, '0,6 mg/kg', true) + satir(.65, '0,9–1,2 mg/kg', false);
    },
    okuma: p => p.kip === 'standart' ? 'Con 0,6 mg/kg se alcanzan condiciones de intubación en 100–120 segundos. La duración del efecto es similar a la del vecuronio. [[K3 s. 195]]' :
      'Con 0,9–1,2 mg/kg el tiempo puede bajar a 60 segundos, pero la duración del efecto del fármaco se prolonga de forma notable. [[K3 s. 195]] Con dosis altas puede aumentar la frecuencia cardíaca. [[K3 s. 196]]'
  });

  VIZ.a12c_yikim = el => SEKIL.sahne(el, {
    baslik: 'Enlace éster y enlaces que cambian en la eliminación de Hofmann',
    vb: [640, 258], vbDar: [360, 258], hareket: true, sure: 5,
    secenek: sec('Vía metabólica', [ ['ester', 'Atracurio · éster'], ['hof', 'Atracurio · Hofmann'], ['sis', 'Cisatracurio'] ]),
    ciz(S, t, p) {
      const x = S.w / 2, ester = p.kip === 'ester', u = Math.min(1, t / 2);
      const form = (x, y, label, renk) => S.t(x, y, label, { ...orta, renk });
      const bag = (x1, y1, x2, y2, renk) => S.cizgi([ [x1, y1], [x2, y2] ], { renk, w: 2.5 });
      // R groups stand for the omitted remainder of the molecule.
      const sol = ester ? 'R–C' : 'R₃N⁺';
      const sag = ester ? 'O–R′' : 'CH₂–CH₂–COOR′';
      const b = ester ? -4 : -54;
      let govde = form(b - 24, 82, sol, 'ink') + bag(b - 4, 76, b + 14, 76, 'clin') +
        S.t(b + 18, 82, sag, { c: 'b' });
      if (ester) {
        govde += form(b - 13, 49, 'O', 'ink') + bag(b - 15, 55, b - 15, 66, 'ink') + bag(b - 11, 55, b - 11, 66, 'ink');
      }
      // Follow the two sides of the highlighted bond into the product row.
      const v = Math.min(1, t / 2.8);
      const dx = u * 12;
      const iz = (sx, ex, renk) => {
        const px = S.lerp(sx, ex, v);
        const py = S.lerp(86, 164, v);
        return S.cizgi([ [sx, 87], [ex, 164] ], { renk, kesik: true, soluk: true, w: 1 }) +
          S.daire(px, py, 3, { renk, dolgu: renk });
      };
      govde += S.ok([ [0, 96], [0, 148] ], { renk: 'muted' }) +
        iz(b - 20, -75, 'basic') + iz(b + (ester ? 48 : 95), 81, 'clin') +
        form(-63 - dx, 184, ester ? 'R–COOH' : 'R₃N', 'basic') +
        form(0, 184, '+', 'muted') +
        form(69 + dx, 184, ester ? 'HO–R′' : 'CH₂=CH–COOR′', 'clin') +
        form(-63 - dx, 213, ester ? 'Ácido' : 'Laudanosina', 'basic') +
        form(69 + dx, 213, ester ? 'Alcohol' : 'Acrilato', 'clin');
      return S.t(x, 22, ester ? 'Hidrólisis del éster' : 'Eliminación de Hofmann', orta) + grup(x, 0, govde) +
        S.t(x, 247, 'R, R′ · partes restantes de la molécula', { a: 'middle', c: 'm' });
    },
    metin: p => ({
      ester: 'Las esterasas inespecíficas explican el 60% del metabolismo del atracurio. Los productos de esta vía son el ácido cuaternario, el alcohol cuaternario y la laudanosina. [[K3 s. 197]]',
      hof: 'A la temperatura y al pH normales del organismo, el atracurio se descompone espontáneamente en laudanosina y monoacrilato cuaternario. [[K3 s. 197]]',
      sis: 'La principal vía de degradación del cisatracurio es la eliminación de Hofmann. El acrilato monocuaternario formado se descompone luego por acción de las esterasas en alcohol monocuaternario y ácido acrílico. [[K3 s. 197]]'
    })[p.kip]
  });

  VIZ.a12c_izomer = el => SEKIL.grafik(el, {
    baslik: 'Comparación de semividas a igual concentración inicial',
    vb: [640, 270], vbDar: [360, 270],
    secenek: sec('Isómero', [ ['ct', 'Cis-trans'], ['tt', 'Trans-trans'], ['cc', 'Cis-cis'] ]),
    x: { min: 0, max: 10.4, ad: 'Tiempo (en unidades de la semivida de los otros isómeros)', adimlar: [0, 1, 10] },
    y: { min: 0, max: 100, ad: 'Cantidad restante (% inicial)', adimlar: [0, 50, 100] },
    yatay: () => [{ y: 50 }],
    egriler: [{ renk: 'basic', f: (x, p) => 100 * Math.pow(.5, x / (p.kip === 'cc' ? 10 : 1)) }],
    noktalar: p => [{ x: p.kip === 'cc' ? 10 : 1, y: 50, renk: 'clin' }],
    okuma: p => p.kip === 'cc' ? 'La semivida del isómero cis-cis es 10 veces la de los demás y su potencia equivale aproximadamente al 10% de la de los demás. No se metaboliza por vía enzimática. [[K3 s. 198]]' :
      'La colinesterasa plasmática metaboliza los isómeros cis-trans y trans-trans. [[K3 s. 199]]'
  });
})();
