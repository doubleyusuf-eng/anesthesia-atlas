(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortada = { a: 'middle', c: 'b' };
  const nombreES = ad => ({ Eter: 'Éter', Piperazin: 'Piperazina', Piperidin: 'Piperidina', Ketamin: 'Ketamina' })[ad] || ad;
  const secim = (ad, kayitlar) => ({
    id: 'secili', ad, liste: Object.keys(kayitlar).map(ad => ({ d: ad, ad: nombreES(ad) })),
  });

  // Formül etiketinin arkasındaki zemin, bağın harfin içinden geçmesini önler.
  function grup(S, x, y, ad, renk = 'ink') {
    return '<g class="a08b-grup">' + S.t(x, y + 6, ad, { ...ortada, renk }) + '</g>';
  }

  function bag(S, a, b, renk = 'ink', cift = false) {
    if (!cift) return S.cizgi([a, b], { renk, w: 3 });
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const uzunluk = Math.hypot(dx, dy);
    return [-4, 4].map(ofset => {
      const x = -dy * ofset / uzunluk, y = dx * ofset / uzunluk;
      return S.cizgi([ [a[0] + x, a[1] + y], [b[0] + x, b[1] + y]], { renk, w: 2.8 });
    }).join('');
  }

  const alkiller = ['metil', 'etil', 'propilo', 'butilo', 'pentil', 'hexil',
    'heptil', 'octil', 'nonil', 'decil', 'undecil', 'dodecil'];
  const alt = sayi => String(sayi).replace(/\d/g, n => '₀₁₂₃₄₅₆₇₈₉'[n]);
  VIZ.a08b_zincir = el => SEKIL.sahne(el, {
    baslik: 'Punto de unión de la cadena alquílica y esqueleto de carbono', vb: [620, 196], vbDar: [360, 196],
    hareket: true, sure: 9,
    param: [{ id: 'karbon', ad: 'N.º de carbonos', min: 1, max: 12, adim: 1, deger: 3 }],
    ciz: (S, t, { karbon }) => {
      const dx = Math.min(45, (S.w - 74) / karbon);
      const bas = (S.w - dx * karbon) / 2;
      const noktalar = [];
      const aci = .38 + .52 * Math.sin(2 * Math.PI * t / 9);
      const izd = (x, y, z = 0) => [x, 83 + (y - 83) * Math.cos(aci) - z * Math.sin(aci)];
      let svg = '', once = izd(bas, 95);
      const r = dx * .27;
      for (let i = 1; i <= karbon; i++) {
        const p = izd(bas + i * dx, i % 2 ? 95 - dx * 0.57 : 95);
        svg += bag(S, once, p, i === 1 ? 'muted' : 'basic');
        noktalar.push(p);
        once = p;
      }
      const kure = (x, y, cap, tur) => '<circle cx="' + x + '" cy="' + y + '" r="' + cap
        + '" fill="url(#a08b-' + tur + ')" stroke="' + S.renk(tur === 'karbon' ? 'basic' : 'muted') + '" stroke-width=".9"/>';
      const yuzey = (tur, renk) => '<radialGradient id="a08b-' + tur + '" cx="32%" cy="26%" r="80%">'
        + '<stop stop-color="' + S.renk('paper') + '"/><stop offset=".48" stop-color="' + S.renk(renk)
        + '"/><stop offset="1" stop-color="' + S.renk('ink') + '"/></radialGradient>';
      let arka = '', on = '', merkezler = '';
      noktalar.forEach(([x,y], i) => {
        const yon = i % 2 ? 1 : -1;
        for (const taraf of [-1, 1]) {
          const h = [x + taraf * r * .85, y + yon * r * 1.65 * Math.cos(aci) - taraf * r * 1.6 * Math.sin(aci)];
          arka += bag(S, [x,y], h, 'muted');
          const atom = kure(...h, r * .63, 'hidrojen');
          if (taraf < 0) arka += atom;
          else on += atom;
        }
        merkezler += kure(x, y, r, 'karbon');
      });
      const sonH = [once[0] + 1.8 * r, once[1] + (karbon % 2 ? 1 : -1) * r];
      svg = '<defs>' + yuzey('karbon', 'basic') + yuzey('hidrojen', 'line') + '</defs>'
        + arka + svg + bag(S, once, sonH, 'muted') + kure(...sonH, r * .63, 'hidrojen') + merkezler + on;
      const formul = karbon === 1 ? 'R–CH₃' : karbon === 2 ? 'R–CH₂–CH₃'
        : 'R–(CH₂)' + alt(karbon - 1) + '–CH₃';
      return svg + grup(S, ...izd(bas, 95), 'R', 'muted')
        + S.t(S.w / 2, 24, alkiller[karbon - 1] + ' · ' + karbon + ' C', ortada)
        + grup(S, S.w / 2, 152, formul, 'basic');
    },
    metin: ({ karbon }) => 'Grupo seleccionado: ' + alkiller[karbon - 1] + '; carbonos: ' + karbon
      + '. [[K3 s. 96]] Al alargarse la cadena disminuye la solubilidad en agua y aumenta la solubilidad en lípidos. [[K3 s. 96]]',
  });

  const baglar = {
    'Éster': 'En el enlace éster del remifentanilo, el oxígeno está unido al carbono del grupo carbonilo. [[K3 s. 97]]',
    Eter: 'En un éter, el oxígeno une dos grupos de base carbonada. [[K3 s. 97]]',
    'Amida': 'En una amida simple, el nitrógeno está unido directamente al carbono carbonílico. [[K3 s. 96]]',
    'Amina': 'En una amina primaria, el nitrógeno lleva dos hidrógenos y un grupo R. [[K3 s. 96]]',
  };
  VIZ.a08b_bag = el => SEKIL.sahne(el, {
    baslik: 'Mapa de enlaces del grupo funcional', vb: [620, 208], vbDar: [360, 208],
    secenek: secim('Enlace o grupo', baglar),
    ciz: (S, t, { secili }) => {
      const karbonil = secili === 'Éster' || secili === 'Amida';
      const azot = secili === 'Amida' || secili === 'Amina';
      const renk = azot ? 'basic' : 'clin';
      const x = S.w / 2 - (karbonil ? 42 : 0);
      const merkez = [x, 114], sol = [x - 62, 150];
      const hetero = karbonil ? [x + 62, 150] : merkez;
      let svg = bag(S, sol, merkez) + grup(S, ...sol, 'R', 'muted');
      if (karbonil) {
        const o = [x, 45];
        svg += bag(S, merkez, o, 'clin', true) + bag(S, merkez, hetero)
          + grup(S, ...merkez, 'C') + grup(S, ...o, 'O', 'clin');
      }
      const [hx, hy] = hetero;
      const uc = [hx + 60, hy + (karbonil ? -35 : 36)];
      svg += bag(S, hetero, uc) + grup(S, ...uc, azot ? 'H' : 'R′', 'muted');
      if (azot) {
        const h = [hx, hy + (karbonil ? 43 : -55)];
        svg += bag(S, hetero, h) + grup(S, ...h, 'H', 'muted');
      }
      return svg + grup(S, ...hetero, azot ? 'N' : 'O', renk);
    },
    metin: ({ secili }) => baglar[secili],
  });

  const halkalar = {
    'Imidazol': { gruplar: ['NH','CH','N','CH','CH'], cift: [1,3], metin: 'El etomidato, la enoximona y la fentolamina llevan un anillo de imidazol. [[K3 s. 98]]' },
    Piperazin: { gruplar: ['NH','CH₂','CH₂','NH','CH₂','CH₂'], cift: [], metin: 'Los dos nitrógenos de la piperazina quedan enfrentados en las posiciones 1 y 4. [[K3 s. 100]]' },
    Piperidin: { gruplar: ['NH','CH₂','CH₂','CH₂','CH₂','CH₂'], cift: [], metin: 'El fentanilo, el alfentanilo, el remifentanilo, la bupivacaína y la ropivacaína llevan un anillo de piperidina. [[K3 s. 100]]' },
    Pirazol: { gruplar: ['NH','N','CH','CH','CH'], cift: [1,3], metin: 'En el núcleo de pirazol del celecoxib, los dos nitrógenos son contiguos. [[K3 s. 101]]' },
  };
  VIZ.a08b_halka = el => SEKIL.sahne(el, {
    baslik: 'Estructura de enlaces de los anillos heterocíclicos', vb: [620, 222], vbDar: [360, 222],
    secenek: secim('Anillo', halkalar),
    ciz: (S, t, { secili }) => {
      const { gruplar, cift } = halkalar[secili];
      const noktalar = gruplar.map((_, i) => {
        const aci = 2 * Math.PI * i / gruplar.length - Math.PI / 2;
        return [S.w / 2 + 85 * Math.cos(aci), 109 + 80 * Math.sin(aci)];
      });
      return noktalar.map((p, i) => bag(S, p, noktalar[(i + 1) % noktalar.length], 'ink', cift.includes(i))).join('')
        + noktalar.map((p, i) => grup(S, ...p, gruplar[i], gruplar[i].startsWith('N') ? 'basic' : 'ink')).join('');
    },
    metin: ({ secili }) => halkalar[secili].metin,
  });

  const metil = {
    'Noradrenalina': ['Adrenalina', 'En la médula suprarrenal, la adición de un metilo a la noradrenalina forma adrenalina. [[K3 s. 99]]'],
    'Diazepam': ['Nordiazepam', 'En el hígado, el diazepam pierde un metilo y se convierte en nordiazepam. [[K3 s. 99]]'],
    Ketamin: ['Norketamina', 'La desmetilación de la ketamina forma norketamina. [[K3 s. 99]]'],
  };
  VIZ.a08b_metil = el => SEKIL.sahne(el, {
    baslik: 'Ganancia y pérdida de metilo en el nitrógeno', vb: [620, 206], vbDar: [360, 350],
    hareket: true, sure: 6, secenek: secim('Molécula de partida', metil),
    ciz: (S, t, { secili }) => {
      const kazanir = secili === 'Noradrenalina';
      const ilerleme = S.clamp((t - 1) / 3, 0, 1);
      function cevre(x, y, metilli, ad, vurgu) {
        const n = [x, y], uc = [x + 51, y - 14];
        const r = [x - 55, y - 29], altUc = [x, y + 39];
        const yol = bag(S, n, uc, 'accent');
        let dal = '';
        if (metilli) {
          // Metil karbonunun üç hidrojeni yerel yapı üzerinde ayrı görünür.
          for (const [dx, dy] of [ [-7,-32], [37,-10], [19,30]]) {
            const h = [uc[0] + dx, uc[1] + dy];
            dal += bag(S, uc, h, 'accent') + grup(S, ...h, 'H', 'accent');
          }
        }
        return bag(S, r, n) + bag(S, n, altUc) + yol
          + '<g opacity="' + vurgu + '">' + S.cizgi([n, uc], { renk: 'accent', w: 9 }) + '</g>'
          + grup(S, ...r, 'R', 'muted') + grup(S, ...altUc, secili === 'Diazepam' ? 'R′' : 'H', 'muted')
          + dal + grup(S, ...n, 'N', 'basic') + grup(S, ...uc, metilli ? 'C' : 'H', 'accent')
          + S.t(x, y + 82, ad, ortada);
      }
      const x = S.dar ? S.w / 2 : 142, y = S.dar ? 52 : 87;
      const sonX = S.dar ? x : S.w - x, sonY = S.dar ? 246 : y;
      const yol = S.dar ? [ [x, 150], [x, 187]] : [ [255, y], [365, y]];
      const p = S.boyunca(yol, ilerleme);
      return cevre(x, y, !kazanir, nombreES(secili), .42 * (1 - ilerleme))
        + S.ok(yol, { renk: 'accent' })
        + S.daire(...p, 4, { renk: 'accent', dolgu: 'accent' })
        + S.t(S.dar ? x + 48 : S.w / 2, S.dar ? 175 : y - 15, kazanir ? '+ CH₃' : '− CH₃', ortada)
        + cevre(sonX, sonY, kazanir, metil[secili][0], .42 * ilerleme);
    },
    metin: ({ secili }) => metil[secili][1],
  });
})();
