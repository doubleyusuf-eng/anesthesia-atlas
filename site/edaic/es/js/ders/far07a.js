(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb: [640, 285], vbDar: [360, 282] };

  function pompa(S, t, ilac, renk, x, y) {
    const boya = S.renk(renk);
    const piston = 71 + 15 * t / 8;
    const hat = [ [204, 32], [226, 32], [238, 43], [260, 43] ];
    return `<g transform="translate(${x} ${y})">
      <path d="M10 45 Q10 39 16 39 H152 L164 45 H193 Q200 45 200 52 V73 Q200 79 193 79 H16 Q9 79 9 72 Z" fill="var(--chip)" stroke="var(--muted)" stroke-width="2"/>
      <path d="M24 79 v4 h22 v-4 M161 79 v4 h21 v-4" fill="var(--muted)"/>
      <rect x="21" y="54" width="43" height="15" rx="3" fill="var(--paper)" stroke="var(--line)"/>
      <path d="M27 65 h7 v-3 h8 v-4 h14" fill="none" stroke="${boya}" stroke-width="2"/>
      <path d="M68 20 H174 L186 28 H199 V35 H186 L174 43 H68 Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="2"/>
      <path d="M${piston} 23 H173 L185 30 H198 V33 H185 L173 40 H${piston} Z" fill="${boya}" opacity=".53"/>
      <path d="M${piston - 42} 32 h42" stroke="var(--muted)" stroke-width="6"/>
      <path d="M${piston} 22 v19 M${piston - 42} 22 v20" stroke="var(--ink)" stroke-width="5"/>
      <path d="M${piston - 46} 21 v24 h-10 v9 h19 V21 Z" fill="var(--muted)"/>
      <path d="M67 16 v31 M111 19 v8 m10 -8 v5 m10 -5 v8 m10 -8 v5 m10 -5 v8" stroke="var(--muted)" stroke-width="2"/>
      <rect x="198" y="27" width="10" height="10" rx="2" fill="var(--chip)" stroke="var(--muted)"/>
      ${S.cizgi(hat, { renk: 'muted', w: 7 })}${S.cizgi(hat, { renk: 'paper', w: 5 })}
      ${S.akis(hat, t, { renk, n: 3, hiz: 0.25, r: 2.7 })}
      ${S.t(10, 8, ilac, { c: 'b', renk })}</g>`;
  }

  VIZ.a07a_pompa = el => SEKIL.sahne(el, {
    vb: [640, 156], vbDar: [360, 250], hareket: true, sure: 8,
    baslik: 'Avance de los émbolos de las jeringas y flujo en la línea de infusión',
    secenek: { id: 'duzen', ad: 'Disposición de las bombas', liste: [
      { d: 'ayri', ad: 'Bombas separadas' }, { d: 'hizli', ad: 'Acelerar remifentanilo' }, { d: 'karisim', ad: 'Mezcla en una sola bomba' }
    ] },
    ciz: (S, t, p) => {
      if (p.duzen === 'karisim') return pompa(S, t, 'Propofol + alfentanilo', 'clin', (S.w - 260) / 2, S.h / 2 - 40);
      return pompa(S, t, 'Propofol', 'basic', S.dar ? 40 : 24, S.dar ? 22 : 32) +
        pompa(S, p.duzen === 'hizli' ? 2 * t : t, 'Remifentanilo', 'clin', S.dar ? 40 : 344, S.dar ? 145 : 32);
    },
    metin: p => p.duzen === 'hizli'
      ? 'Solo el émbolo del remifentanilo se acelera. La infusión de propofol continúa con su propio ajuste. [[K3 s. 75]]'
      : p.duzen === 'ayri'
      ? 'Cada émbolo empuja un solo fármaco. Los objetivos de propofol y remifentanilo pueden ajustarse por separado. [[K3 s. 75]]'
      : 'El mismo émbolo empuja los dos fármacos a la vez. La concentración objetivo del alfentanilo no puede ajustarse de forma independiente. [[K3 s. 75]]'
  });

  // Nitel çizim. Boyutsuz zaman 1 olduğunda iki eğri kesişir ve etki yeri doruğa ulaşır.
  const plazma = u => Math.exp(-u);
  const beyin = u => u * plazma(u);
  VIZ.a07a_bolus = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Tras el bolo, la concentración alcanza su máximo primero en el plasma y después en el sitio del efecto',
    x: { min: 0, max: 10, ad: 'Tiempo tras el bolo (min)', adimlar: [0, 2, 10] },
    y: { min: 0, max: 1.05, ad: 'Concentración relativa' },
    secenek: { id: 'doruk', ad: 'Tiempo al máximo', liste: [
      { d: '1.7', ad: 'Máx. 1,7 min' }, { d: '3.9', ad: 'Máx. 3,9 min' }
    ] },
    egriler: [
      { f: (x,p) => plazma(x / p.doruk), renk: 'basic' },
      { f: (x,p) => beyin(x / p.doruk), renk: 'clin', kesik: true }
    ],
    dikey: p => [{ x: +p.doruk }],
    noktalar: p => [{ x: +p.doruk, y: beyin(1), renk: 'clin' }],
    ek: (S,p,X,Y) => S.t(X(9.8), Y(.94), '━ Plasma', { a: 'end', renk: 'basic', c: 'b' }) +
      S.t(X(9.8), Y(.81), '┄ Sitio del efecto', { a: 'end', renk: 'clin', c: 'b' }),
    okuma: p => 'Máximo elegido: ' + p.doruk.replace('.', ',') + ' min. Antes del máximo, el nivel plasmático es más alto; después, lo es el cerebral. [[K3 s. 76]]'
  });

  VIZ.a07a_analjezi = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Reducción a la mitad del nivel plasmático tras suspender la infusión',
    x: { min: 0, max: 8, ad: 'Tiempo desde la suspensión (min)', adimlar: [0, 3, 8] },
    y: { min: 0, max: 1.16, ad: 'Nivel plasmático relativo' },
    secenek: { id: 'yari', ad: 'Extremos del intervalo de semivida', liste: [
      { d: '3', ad: 'Mínimo · 3 min' }, { d: '8', ad: 'Máximo · 8 min' }
    ] },
    egriler: [{ f: (x,p) => x <= +p.yari ? Math.pow(.5, x / p.yari) : NaN, renk: 'clin' }],
    yatay: () => [{ y: .5 }],
    noktalar: p => [{ x: +p.yari, y: .5, renk: 'clin' }],
    ek: (S,p,X,Y) => S.t(X(0) + 4, Y(1) - 10, 'Suspensión', { c: 'b' }) +
      S.t(X(0) + 4, Y(.5) + 24, 'Mitad del nivel inicial', { c: 'k' }),
    okuma: p => 'En el límite seleccionado, el nivel plasmático se reduce a la mitad en ' + p.yari + ' min. Como la analgesia puede desaparecer con rapidez, se planifica de antemano el control del dolor durante la recuperación. [[K3 s. 77]]'
  });

  const hiz = dk => dk < 10 ? 10 : dk < 20 ? 8 : 6;
  VIZ.a07a_bristol = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Velocidades de infusión que siguen al bolo en el esquema de Bristol',
    x: { min: 0, max: 30, ad: 'Tiempo tras el bolo (min)', adimlar: [0, 10, 20] },
    y: { min: 0, max: 12, ad: 'Velocidad de infusión (mg/kg/h)', adimlar: [0, 6, 8, 10] },
    param: [{ id: 'dk', ad: 'Tiempo transcurrido', min: 0, max: 30, adim: 1, deger: 10, birim: 'min' }],
    ek: (S,p,X,Y) => {
      const basamak = [ [0,10], [10,10], [10,8], [20,8], [20,6], [30,6] ].map(([x,y]) => [X(x),Y(y)]);
      return S.cizgi([...basamak, [X(30),Y(0)], [X(0),Y(0)]], { dolgu: 'basic-soft', renk: 'none' }) +
        S.ok(basamak, { renk: 'basic', w: 3 }) +
        S.cizgi([ [X(p.dk),Y(0)], [X(p.dk),Y(hiz(p.dk))] ], { kesik: true, renk: 'accent' });
    },
    noktalar: p => [{ x: p.dk, y: hiz(p.dk), renk: 'accent' }],
    okuma: p => 'Tras el bolo, en el minuto ' + p.dk + ', la velocidad de infusión es ' + hiz(p.dk) + ' mg/kg/h. [[K3 s. 78]]'
  });
})();
