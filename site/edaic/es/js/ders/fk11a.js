(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secenek = (ad, adlar) => ({
    id: 'secim', ad, liste: adlar.map(ad => ({ ad, d: ad })),
  });
  const ortada = { a: 'middle', c: 'b' };
  VIZ.fk11a_yol = el => SEKIL.sahne(el, {
    baslik: 'Trayectos del gas de muestra y de los datos de medición', vb: [640, 305], vbDar: [360, 241],
    hareket: true, sure: 10,
    secenek: secenek('Método de muestreo', ['Flujo principal', 'Flujo lateral']),
    metin: ({ secim }) => secim === 'Flujo principal'
      ? 'Mientras el gas pasa por el adaptador, el detector con clip realiza la medición. Los pulsos del cable representan los datos enviados al monitor. [[K6 s. 195]]'
      : 'Una parte del gas se deriva a una línea fina. El ventilador aspira la muestra hacia el módulo de medición a través de la trampa de agua. [[K6 s. 196]] El transporte tarda unos segundos. [[K6 s. 197]]',
    ciz(S, t, { secim }) {
      const ana = secim === 'Flujo principal';
      // Yollar resimle aynı koordinatlarda. Kırpma ve ölçek ikisine birlikte uygulanır.
      const hat = ana
        ? [ [300, 155], [300, 122], [306, 97], [319, 79], [346, 64], [391, 55], [440, 51], [524, 52], [600, 46] ]
        : [ [146, 110], [146, 63], [150, 49], [160, 42], [173, 41], [188, 47], [211, 66], [230, 79], [248, 86], [270, 88], [385, 88], [399, 91], [425, 94], [461, 95], [485, 95] ];
      const gaz = ana ? [ [0, 239], [600, 239] ] : [ [0, 110], [180, 110], [199, 118], [216, 141], [228, 165], [228, 204] ];
      const boy = ana ? 400 : 204;
      const cerceve = ana ? '0 27 600 268' : '0 0 600 204';
      const resim = ana ? 'ana-akim' : 'yan-akim';
      return `<svg x="0" y="0" width="${S.w}" height="${S.h - 40}" viewBox="${cerceve}"><image width="600" height="${boy}" href="../img/fizik/11a-${resim}.webp"/>`
        + S.akis(gaz, t, { renk: 'basic', n: 8, hiz: 0.2, r: 4 })
        + S.akis(hat, t, { renk: ana ? 'clin' : 'basic', n: 5, hiz: ana ? 0.6 : 0.2, r: 4 }) + '</svg>'
        + S.daire(17, S.h - 15, 5, { dolgu: 'basic' }) + S.t(30, S.h - 10, ana ? 'Gas respiratorio' : 'Gas respiratorio y muestra derivada')
        + (ana ? S.daire(S.w * 0.52, S.h - 15, 5, { dolgu: 'clin' }) + S.t(S.w * 0.52 + 13, S.h - 10, 'Datos de medición') : '');
    },
  });

  VIZ.fk11a_beer = el => SEKIL.grafik(el, {
    baslik: 'Concentración de CO₂ y absorbancia relativa', vb: [640, 285], vbDar: [360, 258],
    x: { min: 0, max: 5, ad: 'Conc. de CO₂ (% en volumen)', adimlar: [0, 5] },
    y: { min: 0, max: 1, ad: 'Absorbancia relativa', adimlar: [0, 0.5, 1] },
    param: [{ id: 'c', ad: 'CO₂ en volumen', min: 0, max: 5, adim: 0.1, deger: 5, birim: '%' }],
    egriler: [{ f: c => c / 5, renk: 'accent' }],
    noktalar: p => [{ x: p.c, y: p.c / 5 }],
    dikey: p => [{ x: p.c }], yatay: p => [{ y: p.c / 5 }],
    okuma: p => 'Con un ' + p.c.toLocaleString('es-ES') + '% de CO₂ en volumen, la absorbancia relativa a la medida con un 5% de CO₂ es del '
      + Math.round(100 * p.c / 5) + '%. [[K6 s. 197–198]]',
  });

  // Yatay konum ve bant genişlikleri şematiktir. Yalnız CO₂ tepe dalga boyu ölçeklidir.
  const safTepe = x => Math.exp(-Math.pow((x - 0.46) / 0.092, 2));
  const karisimTepe = x => 0.73 * Math.exp(-Math.pow((x - 0.51) / 0.17, 2));
  const dalgaKonumu = { 'Lado de onda corta': 0.32, 'Pico de CO₂': 0.46, 'Lado de onda larga': 0.64 };
  VIZ.fk11a_tepe = el => SEKIL.grafik(el, {
    baslik: 'Ensanchamiento por colisión y absorbancia en la longitud de onda seleccionada', vb: [640, 305], vbDar: [360, 290],
    x: { min: 0, max: 1, ad: 'Long. de onda (µm)' },
    y: { min: 0, max: 1.2, ad: 'Absorbancia relativa' },
    secenek: secenek('Long. de onda de medida', ['Pico de CO₂', 'Lado de onda corta', 'Lado de onda larga']),
    egriler: [
      { f: safTepe, renk: 'basic', w: 3 },
      { f: karisimTepe, renk: 'clin', w: 3, kesik: true },
    ],
    dikey: p => [{ x: dalgaKonumu[p.secim] }],
    noktalar: p => {
      const x = dalgaKonumu[p.secim];
      return [{ x, y: safTepe(x), renk: 'basic' }, { x, y: karisimTepe(x), renk: 'clin' }];
    },
    ek: (S, p, X, Y) => S.t(X(0.46), Y(0) + 20, '4,28', ortada)
      + S.t(X(0.21), Y(1.01), 'CO₂', { renk: 'basic', c: 'b' })
      + S.t(X(0.61), Y(0.82), 'Mezcla', { renk: 'clin', c: 'b' }),
    okuma: p => (p.secim === 'Pico de CO₂'
      ? 'La curva continua tiene su pico en 4,28 µm para CO₂ puro. [[K6 s. 197]]'
      : 'Los marcadores muestran la absorción de las dos muestras en la misma longitud de onda. [[K6 s. 197–198]]')
      + ' Con N₂O presente, la banda del CO₂ puede ensancharse y el pico puede desplazarse (curva discontinua). [[K6 s. 197–198]]',
  });

  VIZ.fk11a_hucre3b = el => {
    const derisim = { id: 'c', ad: 'CO₂ en muestra', min: 0, max: 5, adim: 0.5, deger: 5, birim: '%' };
    let yedekIsin;
    return SEKIL.uc(el, {
      baslik: 'Celda de medición de un capnógrafo de infrarrojos',
      gorus: { target: [0, 0.29, 0], theta: 0.13, phi: 1.23, dist: 2.45, fitAspect: 1.6 },
      param: [derisim],
      kur(K, G) {
        const { THREE: T, MAT, std, glass, put, cylG, rbox } = K;
        const eksen = 0.32;
        const yuva = (x, w) => put(G, rbox(w, 0.17, 0.26, 0.014, MAT.shell2), x, 0.15);
        const disk = (x, r, boy, malzeme) =>
          put(G, new T.Mesh(cylG(r, r, boy, 48), malzeme), x, eksen, 0, 0, 0, Math.PI / 2);
        const halka = (x, r, kesit) =>
          put(G, new T.Mesh(new T.TorusGeometry(r, kesit, 10, 48), MAT.metal), x, eksen, 0, 0, Math.PI / 2);
        put(G, rbox(1.69, 0.07, 0.47, 0.02, MAT.dark), 0, 0.055);
        yuva(-0.69, 0.19);
        yuva(-0.43, 0.065);
        yuva(0.68, 0.16);
        disk(-0.78, 0.115, 0.045, MAT.shell);
        const bobin = Array.from({ length: 113 }, (_, i) => {
          const t = i / 112, a = 12 * Math.PI * t;
          return new T.Vector3(-0.75 + 0.15 * t, eksen + 0.045 * Math.cos(a), 0.045 * Math.sin(a));
        });
        put(G, new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(bobin), 112, 0.009, 8, false),
          std(0xff9742, 0.35, 0.2, { emissive: 0x9a3209 })));
        disk(-0.43, 0.107, 0.016, glass(0x539aaa, 0.7));
        halka(-0.43, 0.11, 0.012);
        // Açık ön yüzey, hazne döndürüldüğünde arka metal cidarı ve iki safir pencereyi gösterir.
        const cidar = new T.CylinderGeometry(0.145, 0.145, 0.68, 48, 1, true, Math.PI / 2, Math.PI);
        put(G, new T.Mesh(cidar, std(0xb2c3cd, 0.36, 0.55, { side: T.DoubleSide })), 0.08, eksen, 0, 0, 0, Math.PI / 2);
        for (const x of [-0.26, 0.42]) {
          disk(x, 0.135, 0.015, glass(0x83d2ed, 0.30));
          halka(x, 0.14, 0.013);
          yuva(x, 0.065);
          const port = put(G, new T.Mesh(cylG(0.031, 0.037, 0.107, 24, true), MAT.chrome),
            x + (x < 0 ? 0.07 : -0.07), eksen + 0.14, -0.055);
          put(port, new T.Mesh(new T.TorusGeometry(0.031, 0.005, 8, 32), MAT.metal), 0, 0.053, 0, Math.PI / 2);
        }
        disk(0.69, 0.12, 0.095, MAT.shell);
        disk(0.637, 0.089, 0.015, MAT.black);

        const isik = new T.MeshBasicMaterial({ color: K.lin(0xce590c), toneMapped: false, transparent: true, opacity: 0.86, depthWrite: false });
        disk(-0.43, 0.014, 0.34, isik);
        const demet = [];
        for (let i = 0; i < 16; i++) {
          const x = -0.26 + (i + 0.5) * 0.9 / 16;
          demet.push(disk(x, 0.017, 0.9 / 16, isik.clone()));
        }
        const atom = new T.SphereGeometry(0.015, 14, 10);
        const oksijen = std(0xbd4030, 0.36);
        const molekuller = Array.from({ length: 10 }, (_, i) => {
          const grup = put(G, new T.Group(), -0.21 + (i * 7 % 10) * 0.061, eksen, 0);
          for (const k of [-1, 0, 1]) put(grup, new T.Mesh(atom, k ? oksijen : MAT.dark), 0.026 * k);
          return grup;
        });
        return {
          upd(dt, t, p) {
            demet.forEach((parca, i) => {
              const derinlik = Math.min(1, (i + 0.5) / 12);
              parca.material.opacity = 0.86 * Math.exp(-1.8 * p.c / 5 * derinlik);
            });
            molekuller.forEach((m, i) => {
              m.visible = i < p.c * 2;
              const faz = t * 0.85 + i * 2.4;
              m.position.y = eksen + 0.057 * Math.sin(faz);
              m.position.z = 0.065 * Math.cos(faz);
              m.rotation.z = 0.85 * Math.sin(faz);
              m.rotation.y = i * 1.2 + t * 0.2;
            });
          },
        };
      },
      metin: p => {
        if (yedekIsin) yedekIsin.style.opacity = Math.exp(-1.8 * p.c / 5);
        return 'Del haz emitido por el filamento de la izquierda, el filtro deja pasar la radiación de 4,28 µm. [[K6 s. 197–198]] '
          + 'La muestra contiene un ' + p.c.toLocaleString('es-ES') + '% de CO₂ en volumen. '
          + (p.c ? 'El CO₂ absorbe parte de la radiación.' : 'No hay absorción por CO₂.')
          + ' El fotodetector de la derecha mide la radiación transmitida. [[K6 s. 197–198]]';
      },
      yedek(kutu) {
        kutu.innerHTML = '<svg viewBox="0 0 1024 342" role="img" aria-label="Corte óptico de la celda de medición"><image href="../img/fizik/11a-analizor.webp" width="1024" height="342"/><path d="M147 155H343" stroke="#cf751b" stroke-width="7"/><path class="fk11a-gecen" d="M343 155H883" stroke="#cf751b" stroke-width="7"/></svg>';
        yedekIsin = kutu.querySelector('.fk11a-gecen');
        yedekIsin.style.opacity = Math.exp(-1.8 * el.querySelector('input').value / 5);
        const buton = el.querySelector('.sk-oyn');
        if (buton) buton.hidden = true;
      },
    });
  };

  const evreler = [
    { ad: 'A–B', metin: 'Al comenzar la espiración, la mezcla de los gases en la cámara de muestra da al ascenso del CO₂ su forma de S. [[K6 s. 199]]' },
    { ad: 'B–C', metin: 'La meseta espiratoria asciende ligeramente y alcanza la concentración máxima en el punto C. [[K6 s. 199]]' },
    { ad: 'C–D', metin: 'La línea discontinua en C es el nivel de EtCO₂. [[K6 s. 199]] Al comenzar la inspiración, la concentración de CO₂ desciende. [[K6 s. 199]]' },
    { ad: 'D–E', metin: 'Durante el resto de la inspiración, el CO₂ se mantiene en un nivel bajo. [[K6 s. 195]] [[K6 s. 199]]' },
  ];
  VIZ.fk11a_kapno = el => SEKIL.sahne(el, {
    baslik: 'Concentración de CO₂ frente al tiempo en una respiración', vb: [640, 235], vbDar: [360, 235],
    secenek: secenek('Fase respiratoria', evreler.map(e => e.ad)),
    metin: ({ secim }) => evreler.find(e => e.ad === secim).metin,
    ciz: (S, t, { secim }) => {
      const x = u => 30 + u * (S.w - 60);
      const noktalar = [ [0, 170], [0.27, 81], [0.63, 61], [0.76, 170], [1, 170]];
      let svg = S.t(18, 22, 'Conc. de CO₂') + S.t(S.w - 14, 222, 'Tiempo', { a: 'end' })
        + S.cizgi([ [16, 33], [16, 184], [S.w - 14, 184]], { renk: 'ink' })
        + S.cizgi([ [16, 61], [S.w - 18, 61]], { renk: 'muted', kesik: true })
        + S.t(S.w - 18, 48, 'EtCO₂', { a: 'end', c: 'b' });
      evreler.forEach((evre, i) => {
        const [a, ya] = noktalar[i], [b, yb] = noktalar[i + 1];
        const pts = Array.from({ length: 33 }, (_, k) => {
          const u = k / 32, sekil = (i === 0 || i === 2) ? u * u * (3 - 2 * u) : u;
          return [x(a + (b - a) * u), ya + (yb - ya) * sekil];
        });
        svg += S.cizgi(pts, { renk: evre.ad === secim ? 'accent' : 'muted', w: evre.ad === secim ? 6 : 3 });
      });
      return svg + noktalar.map(([u, y], i) => S.daire(x(u), y, 4, { dolgu: 'ink' })
        + S.t(x(u), y + (i === 2 ? -11 : i === 1 ? 25 : -12), 'ABCDE'[i], ortada)).join('');
    },
  });

  VIZ.fk11a_ornekcihaz = el => SEKIL.cizim(el, {
    baslik: 'Muestreo de flujo principal y flujo lateral en el circuito respiratorio',
    giris: 'En el flujo principal, el detector se acopla al circuito; en el flujo lateral, una línea fina lleva el gas al monitor. [[K6 s. 195–196]]',
    gorunumler: [
      { ad: 'Flujo principal', resim: '../img/fizik/11a-ana-akim.webp', en: 1024, boy: 683, kirp: [0, 54, 1024, 472],
        noktalar: [
          { x: 337, y: 408, ad: 'Adapt. del circuito', metin: 'Esta pieza especial del tubo del circuito respiratorio aloja el detector. [[K6 s. 195]]' },
          { x: 509, y: 297, ad: 'Detector con clip', metin: 'El detector se acopla desde fuera al adaptador y mide en el lugar por donde pasa el gas. [[K6 s. 195]]' },
          { x: 673, y: 97, ad: 'Cable de datos', metin: 'Transporta la información de medición entre el detector y el monitor de anestesia. [[K6 s. 195]]' },
        ] },
      { ad: 'Flujo lateral', resim: '../img/fizik/11a-yan-akim.webp', en: 1024, boy: 349,
        noktalar: [
          { x: 252, y: 142, ad: 'Punto de muestreo del circuito', metin: 'Aquí se conecta la línea fina de muestreo al circuito respiratorio. [[K6 s. 196]]' },
          { x: 494, y: 150, ad: 'Línea de muestreo', metin: 'La ligera presión negativa creada en el extremo del módulo aspira el gas por este tubo fino. [[K6 s. 196]]' },
          { x: 717, y: 219, ad: 'Trampa de agua', metin: 'Retiene el agua condensada de la muestra antes de que llegue al módulo. [[K6 s. 196]]' },
          { x: 906, y: 176, ad: 'Módulo de medida', metin: 'El módulo del monitor puede tener tamaño suficiente para alojar un analizador de oxígeno en serie con el analizador de infrarrojos. [[K6 s. 196]]' },
        ] },
    ],
  });
  VIZ.fk11a_optik = el => SEKIL.cizim(el, {
    baslik: 'Corte de la cámara de muestra en un analizador de infrarrojos',
    giris: 'La radiación va del filamento de la izquierda al fotodetector de la derecha y atraviesa el filtro y la cámara de muestra. [[K6 s. 198]]',
    gorunumler: [{ ad: 'Vía óptica', resim: '../img/fizik/11a-analizor.webp', en: 1024, boy: 342,
      noktalar: [
        { x: 134, y: 155, ad: 'Filamento calentado', metin: 'El filamento calentado es la fuente de radiación infrarroja. [[K6 s. 198]]' },
        { x: 261, y: 155, ad: 'Filtro de long. de onda', metin: 'Selecciona la longitud de onda que absorbe el gas objetivo. [[K6 s. 198]]' },
        { x: 343, y: 156, ad: 'Ventana de entrada', metin: 'Un material transparente a los infrarrojos, como el zafiro, permite que la radiación llegue a la muestra. [[K6 s. 198]]' },
        { x: 552, y: 157, ad: 'Cámara de muestra', metin: 'La radiación seleccionada atraviesa el gas que se va a medir. [[K6 s. 198]]' },
        { x: 783, y: 155, ad: 'Ventana de salida', metin: 'La ventana transparente a la salida de la cámara deja pasar la radiación al fotodetector. [[K6 s. 198]]' },
        { x: 884, y: 151, ad: 'Fotodetector', metin: 'Mide la intensidad de la radiación infrarroja que ha atravesado la cámara de muestra. [[K6 s. 198]]' },
      ] }],
  });
})();
