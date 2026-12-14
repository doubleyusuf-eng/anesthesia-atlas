(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = h => ({ vb: [600, h], vbDar: [360, h] });
  const secim = (ad, liste) => ({ id: 'secili', ad, liste: liste.map(ad => ({ d: ad, ad })) });
  const etiket = (S, x, y, ad, renk = 'ink') => S.t(x, y, ad, { a: 'middle', c: 'b', renk });
  const grup = (transform, svg) => `<g transform="${transform}">${svg}</g>`;
  const yol = (S, d, dolgu, renk, w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

  // Yerel koordinatlarda iki yaprakçık. Proteinlerin kapladığı aralıkta lipit çizilmez.
  function tabaka(S, uzunluk, bosluk = [], t = 0) {
    let s = '';
    for (let x = 7; x < uzunluk - 5; x += 13) {
      if (bosluk.some(([a, b]) => x >= a && x <= b)) continue;
      const kayma = 2 * Math.sin(t + x / 17);
      for (const yon of [-1, 1]) {
        const kuyruk = yol(S, 'M-2 1 Q-5 6 -4 11 L-5 19 M2 1 L4 9 L1 13 L4 19', 'none', 'basic', 1.9);
        const bas = yol(S, 'M-5 0 C-6 -8 5 -9 5 -2 C6 4 -3 6 -5 0Z', 'basic-soft', 'basic', 1.5);
        s += grup(`translate(${x + kayma} ${-22 * yon}) scale(1 ${yon})`, kuyruk + bas);
      }
    }
    return s;
  }

  // İki kıvrımlı protein yüzeyi, ortada substratı çevreleyen bağlanma cebi.
  function tasiyici(S, x, y, aciklik, renk = 'clin') {
    let s = '';
    for (const yon of [-1, 1]) {
      const govde = yol(S, 'M-7 -34 C-19 -48 -36 -30 -29 -14 C-24 -2 -29 11 -25 24 C-21 39 -4 40 -4 24 C-4 15 -13 10 -12 0 C-10 -11 -1 -22 -7 -34Z', renk + '-soft', renk);
      const kivrim = yol(S, 'M-20 -25 C-26 -11 -16 -7 -20 6 S-20 22 -15 27', 'none', renk, 1.4);
      s += grup(`translate(${x} ${y}) scale(${yon} 1) rotate(${aciklik})`, govde + kivrim);
    }
    return s;
  }

  VIZ.a01_zar = el => SEKIL.sahne(el, {
    ...boyut(222), hareket: true, baslik: 'Proteína de canal que se mueve en la bicapa fosfolipídica',
    metin: () => 'Las cabezas hidrófilas miran hacia las dos superficies acuosas y las cadenas lipófilas hacia el centro de la membrana. Las proteínas insertadas en la membrana pueden desplazarse en el plano de la membrana. [[K3 s. 1]]',
    ciz(S, t) {
      const kanal = S.w * 0.52 + 7 * Math.sin(t * 0.8);
      const y = 110, son = S.w - 64;
      let s = grup('translate(16 110)', tabaka(S, son - 16, [ [kanal - 46, kanal + 14] ], t));
      s += tasiyici(S, kanal, y, 0);
      s += etiket(S, kanal, 44, 'Proteína de membrana', 'clin') + S.cizgi([ [kanal, 51], [kanal, 68] ], { renk: 'clin' });
      s += S.ok([ [son + 13, 82], [son + 13, 138] ], { cift: true, renk: 'muted' });
      s += S.t(S.w - 7, 166, '≈ 10 nm', { a: 'end' });
      s += S.daire(36, 133, 6.7, { dolgu: 'none', renk: 'basic', w: 1.3 });
      s += S.cizgi([ [37, 139], [37, 157], [29, 167] ], { renk: 'basic' }) + S.t(13, 188, 'Cabeza hidrófila');
      s += S.cizgi([ [115, 109], [115, 153], [137, 168] ], { renk: 'muted' }) + S.t(121, 191, 'Cadenas lipófilas');
      return s + S.t(13, 36, 'Extracelular', { c: 'k m' })
        + S.t(13, 216, 'Intracelular', { c: 'k m' });
    },
  });

  VIZ.a01_ach = el => SEKIL.sahne(el, {
    ...boyut(245), hareket: true, baslik: 'Vista superior del receptor de ACh',
    secenek: secim('Unión del ligando', ['ACh unida', 'Sin ACh']),
    metin: ({ secili }) => secili === 'Sin ACh'
      ? 'Cinco subunidades rodean el canal central. Los sitios de unión de las dos subunidades α idénticas están vacíos. [[K3 s. 2–3]]'
      : 'Cuando se unen dos moléculas de ACh, el poro se abre. Los iones atraviesan el canal abierto a unos 10⁷ s⁻¹. El canal es selectivo para cationes pequeños. [[K3 s. 2–3]]',
    ciz(S, t, { secili }) {
      const acik = secili === 'ACh unida', x = S.w / 2, y = 109;
      let s = '';
      for (let i = 0; i < 5; i++) {
        const alfa = i === 1 || i === 4, renk = alfa ? 'clin' : 'basic';
        const kayma = acik ? 12 : 0;
        const lob = yol(S, 'M-38 -51 C-48 -66 -29 -82 -8 -82 C16 -86 42 -72 40 -56 C37 -43 23 -41 16 -23 Q8 -6 0 -3 Q-12 -1 -16 -19 C-21 -32 -31 -39 -38 -51Z', renk + '-soft', renk);
        const iz = yol(S, 'M-27 -59 Q-13 -76 8 -70 M-13 -37 Q-1 -46 16 -40', 'none', renk, 1.5);
        const aci = 72 * i;
        s += grup(`translate(${x} ${y}) rotate(${aci}) translate(0 ${-kayma})`, lob + iz);
        const rad = aci * Math.PI / 180;
        if (alfa) {
          s += etiket(S, x + Math.sin(rad) * (55 + kayma), y - Math.cos(rad) * (55 + kayma) + 5, 'α');
          if (acik) {
            const mesafe = 86 + kayma;
            const px = x + mesafe * Math.sin(rad), py = y - mesafe * Math.cos(rad);
            s += grup(`translate(${px} ${py}) rotate(${aci})`, yol(S, 'M-9 -2 Q-11 -9 -4 -10 L0 -7 L7 -8 Q13 -4 8 1 L2 3 L-3 1 Q-8 4 -9 -2Z', 'accent', 'accent'));
            s += etiket(S, px + Math.sign(Math.sin(rad)) * 29, py + 4, 'ACh', 'accent');
          }
        }
      }
      if (acik) {
        const r = 11 - 7 * ((t * 0.75) % 1);
        s += S.daire(x, y, r, { renk: 'basic', dolgu: 'basic-soft' })
          + S.cizgi([ [x-r/2, y], [x+r/2, y] ], { renk: 'basic' })
          + S.cizgi([ [x, y-r/2], [x, y+r/2] ], { renk: 'basic' });
      }
      return s + etiket(S, x, 231, acik ? 'Poro abierto · paso de cationes' : 'Poro cerrado');
    },
  });

  VIZ.a01_pompa = el => SEKIL.sahne(el, {
    ...boyut(245), hareket: true, baslik: 'Movimiento de solutos en el transporte activo primario y secundario',
    secenek: secim('Transportador', ['Na⁺/K⁺ ATPasa', 'Simporte Na⁺/aminoácido']),
    metin: ({ secili }) => secili === 'Na⁺/K⁺ ATPasa'
      ? 'La hidrólisis de ATP permite transportar los iones Na⁺ y K⁺ en direcciones opuestas, contra sus propios gradientes. [[K3 s. 4]]'
      : 'El Na⁺ entra en la célula desde la luz a favor del gradiente creado por la ATPasa. El mismo transportador introduce también el aminoácido. [[K3 s. 4]]',
    ciz(S, t, { secili }) {
      const pompa = secili === 'Na⁺/K⁺ ATPasa', x = S.w / 2, y = 121;
      const u = (t * 0.35 + 0.2) % 1;
      let s = grup('translate(12 121)', tabaka(S, S.w - 24, [ [x-43, x+19] ]));
      s += tasiyici(S, x, y, 7 * Math.cos(u * Math.PI * 2));
      s += S.t(12, 23, pompa ? 'Extracelular' : 'Luz', { c: 'm' }) + S.t(12, 222, 'Intracelular', { c: 'm' });
      const v = pompa ? u * 2 % 1 : u;
      const sodyum = !pompa || u < 0.5;
      const yukY = sodyum && pompa ? 185 - 126*v : 59 + 126*v;
      s += S.ok(pompa ? [ [x-8, 79], [x-40, 57] ] : [ [x-40, 57], [x-8, 79] ], { renk: 'basic', w: 2 });
      s += S.ok([ [x+40, 57], [x+8, 79] ], { renk: 'clin', w: 2 });
      s += etiket(S, x-59, 49, 'Na⁺', 'basic') + etiket(S, x+59, 49, pompa ? 'K⁺' : 'Aminoácido', 'clin');
      const px = pompa ? x : x-8;
      s += S.daire(px, yukY, 6, { dolgu: sodyum ? 'basic' : 'clin', renk: 'paper' });
      if (!pompa) s += grup(`translate(${x+7} ${yukY})`, yol(S, 'M-6 -3 L0 -7 L7 -3 L5 5 L-3 7Z', 'clin', 'paper'));
      return s + etiket(S, x, 226, pompa ? 'Hidrólisis de ATP · antiporte' : 'Gradiente de Na⁺ · simporte');
    },
  });

  VIZ.a01_gradyan = el => SEKIL.sahne(el, {
    ...boyut(215), hareket: true, baslik: 'Flujo neto del fármaco libre según la diferencia de concentración',
    secenek: secim('Gradiente', ['Dif. pequeña', 'Dif. grande']),
    metin: ({ secili }) => secili === 'Dif. pequeña'
      ? 'Cuando las concentraciones de fármaco libre a ambos lados son parecidas, el paso neto es lento. [[K3 s. 5]]'
      : 'Si la concentración en el sitio de acción es constante y aumenta el fármaco libre en plasma, pasa más fármaco por unidad de tiempo. [[K3 s. 5]]',
    ciz(S, t, { secili }) {
      const x = S.w/2, buyuk = secili === 'Dif. grande';
      let s = grup(`translate(${x} 45) rotate(90)`, tabaka(S, 116));
      for (const yon of [-1, 1]) {
        const sayi = yon > 0 ? 5 : buyuk ? 25 : 9;
        for (let i = 0; i < sayi; i++) {
          const dx = 42 + (i * 41 % (x-57));
          const dy = 53 + i * 31 % 100;
          s += S.daire(x + yon * dx + 3*Math.sin(t+i), dy + 3*Math.cos(t+i), 4, { dolgu: 'clin', renk: 'clin' });
        }
      }
      for (let i = 0; i < (buyuk ? 5 : 1); i++) {
        const u = (0.48 + t*0.32 + i*0.21) % 1;
        s += S.daire(x - 53 + 106*u, 64 + (i*39 + 40)%83 + 3*Math.sin(u*6+i), 5, { dolgu: 'clin', renk: 'paper' });
      }
      return s + etiket(S, x/2, 25, 'Plasma') + etiket(S, x*1.5, 25, 'Sitio de acción')
        + S.ok([ [x-55, 175], [x+55, 175] ], { renk: 'clin', w: buyuk ? 4 : 2 })
        + etiket(S, x, 203, 'Paso neto');
    },
  });

  const bazYuksuz = (pH, pKa) => 100 / (1 + 10 ** (pKa - pH));
  const yuzde = { min: 0, max: 100, ad: 'Fracción sin carga (%)', adimlar: [0, 50, 100] };
  VIZ.a01_iyon = el => SEKIL.grafik(el, {
    ...boyut(300), baslik: 'Fracciones sin carga del ácido y de la base según la diferencia entre pH y pKa',
    x: { min: -2, max: 2, ad: 'pH − pKa', adimlar: [-2, 0, 2] }, y: yuzde,
    param: [{ id: 'fark', ad: 'pH − pKa', min: -2, max: 2, adim: 0.1, deger: 0 }],
    egriler: [
      { f: x => 100 - bazYuksuz(x, 0), renk: 'clin', ad: 'Ácido · XH', adYer: 0.23 },
      { f: x => bazYuksuz(x, 0), renk: 'basic', ad: 'Base · X', adYer: 0.77, kesik: true },
    ],
    dikey: p => [{ x: p.fark }],
    noktalar: p => [{ x: p.fark, y: bazYuksuz(p.fark, 0), renk: 'basic' }, { x: p.fark, y: 100-bazYuksuz(p.fark, 0), renk: 'clin' }],
    okuma: p => p.fark === 0 ? 'Cuando pH = pKa, la mitad del ácido y la mitad de la base carecen de carga. [[K3 s. 6]]'
      : p.fark < 0 ? 'El pH es inferior al pKa. En el ácido predomina el XH sin carga y en la base el XH⁺ cargado. [[K3 s. 6]]'
      : 'El pH es superior al pKa. En el ácido predomina el X⁻ cargado y en la base el X sin carga. [[K3 s. 6]]',
  });

  VIZ.a01_opioid = el => SEKIL.grafik(el, {
    ...boyut(300), baslik: 'Fracciones sin carga de alfentanilo y fentanilo en el mismo eje de pH',
    x: { min: 5, max: 10, ad: 'pH del medio', adimlar: [5, 6.5, 8.4, 10] }, y: yuzde,
    secenek: secim('Mostrar el punto de pKa', ['alfentanilo', 'fentanilo']),
    egriler: [
      { f: x => bazYuksuz(x, 6.5), renk: 'clin' },
      { f: x => bazYuksuz(x, 8.4), renk: 'basic', kesik: true },
    ],
    ek: (S, p, X, Y) => S.t(X(6.33), Y(68), 'alfentanilo', { a: 'middle', c: 'b k', renk: 'clin' })
      + S.t(X(8.18), Y(74), 'fentanilo', { a: 'middle', c: 'b k', renk: 'basic' }),
    yatay: () => [{ y: 50 }],
    noktalar: p => [{ x: p.secili === 'alfentanilo' ? 6.5 : 8.4, y: 50, renk: p.secili === 'alfentanilo' ? 'clin' : 'basic' }],
    okuma: p => p.secili === 'alfentanilo'
      ? 'El pKa del alfentanilo es 6,5. Su mayor fracción sin carga a pH fisiológico y su mayor gradiente inicial contribuyen al inicio rápido de acción. [[K3 s. 6–7]]'
      : 'El pKa del fentanilo es 8,4. A pH fisiológico su fracción sin carga es menor, pero su forma sin carga es más soluble en lípidos. [[K3 s. 6–7]]',
  });

  VIZ.a01_serbest = el => SEKIL.sahne(el, {
    ...boyut(219), hareket: true, baslik: 'Fármaco liberado y capacidad de la vía metabólica',
    secenek: secim('Vía metabólica', ['Caso general', 'Casi saturada']),
    metin: ({ secili }) => secili === 'Caso general'
      ? 'Cuando disminuye la unión, se acelera el metabolismo del fármaco liberado. En el nuevo equilibrio la concentración libre cambia muy poco. [[K3 s. 7]]'
      : 'Si la vía metabólica de un fármaco que se une en gran medida a las proteínas, como la fenitoína, está cerca de la saturación, el fármaco libre puede acumularse hasta niveles tóxicos. [[K3 s. 7]]',
    ciz(S, t, { secili }) {
      const sinirli = secili === 'Casi saturada', sol = S.w*0.19, sag = S.w*0.82;
      const protein = yol(S, 'M-39 -6 C-52 -29 -31 -47 -12 -40 C0 -54 32 -42 37 -23 Q41 -13 28 -14 Q12 -16 11 -3 Q10 13 28 12 Q46 7 40 26 C37 45 14 48 3 37 C-19 54 -41 33 -33 18 Q-25 4 -39 -6Z', 'basic-soft', 'basic');
      const pli = yol(S, 'M-28 -24 Q-15 -36 -7 -26 T11 -29 M-19 25 Q-8 13 0 23 T21 28', 'none', 'basic', 1.5);
      let s = grup(`translate(${sol} 102)`, protein + pli);
      const enzyme = yol(S, 'M-29 -31 C-11 -47 19 -40 32 -22 C48 0 37 33 16 38 C-6 48 -36 33 -35 15 Q-34 8 -22 8 Q-6 9 -7 -2 Q-9 -12 -23 -13 Q-43 -12 -29 -31Z', 'clin-soft', 'clin');
      s += grup(`translate(${sag} 102)`, enzyme + yol(S, 'M2 -27 Q26 -29 27 -6 M4 25 Q18 28 25 13', 'none', 'clin', 1.5));
      const ilac = (x,y) => grup(`translate(${x} ${y})`, yol(S, 'M-7 -4 L0 -8 L7 -4 L7 4 L0 8 L-7 4Z', 'accent', 'paper', 1.3));
      const u = S.clamp(((t * 0.23 + 0.3) % 1 - 0.2) / 0.65, 0, 1);
      const konum = S.boyunca([ [sol+22, 102], [S.w/2, 89], [sag-18, 102] ], u);
      s += ilac(...konum);
      if (sinirli) {
        for (let i=0; i<8; i++) {
          s += ilac(S.w/2 + (i%4-1.5)*17 + 3*Math.sin(i+t), 114 + Math.floor(i/4)*18 + 4*Math.cos(i+t));
        }
      }
      s += S.ok([ [sol+32, 171], [sag-32, 171] ], { renk: 'muted' });
      return s + etiket(S, sol, 31, 'Proteína plasmática') + etiket(S, sag, 31, 'Metabolismo')
        + etiket(S, S.w/2, 203, sinirli ? 'El fármaco libre se acumula' : 'El fármaco libre se metaboliza');
    },
  });
})();
