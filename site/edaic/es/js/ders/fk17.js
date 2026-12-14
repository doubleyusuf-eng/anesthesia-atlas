(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({ id: 'secim', ad, liste: adlar.map(ad => ({ ad, d: ad })) });
  const ortada = { a: 'middle', c: 'b' };
  const grup = (x, y, svg) => `<g transform="translate(${x} ${y})">${svg}</g>`;
  function parca(S, d, dolgu = 'none', renk = 'ink', w = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }

  VIZ.fk17_ariza = el => SEKIL.adim(el, {
    baslik: 'Decisión de devolver al servicio un dispositivo averiado', vb: [640, 267], vbDar: [360, 267], oto: false,
    adimlar: [
      { ad: 'Evaluación', metin: 'El dispositivo se retira de uso de inmediato. Las circunstancias de la avería se comunican a ingeniería clínica mediante el formulario o portal adecuado. [[K6 s. 291]]' },
      { ad: 'Pendiente de revisión', metin: 'Si falta la reparación o la revisión, el dispositivo permanece fuera de uso. Puede ser necesario devolverlo al fabricante o darlo de baja. [[K6 s. 291]]' },
      { ad: 'Revisión completada', metin: 'Tras la reparación, cuando ingeniería clínica revisa el dispositivo, este puede volver a utilizarse. [[K6 s. 291]]' },
    ],
    ortak: (S, i) => {
      const x = S.w / 2, sol = S.w / 4, sag = S.w - sol;
      function dal(yon, hedef, ad, sonuc, etkin, renk) {
        const kol = x + yon * 93;
        return S.ok([ [kol, 110], [hedef, 110], [hedef, 193]], { renk: etkin ? renk : 'muted', w: etkin ? 3.5 : 1.6 })
          + S.t(hedef + yon * 9, 164, ad, { a: yon < 0 ? 'end' : 'start' })
          + S.kutu(hedef - 77, 196, 154, 48, { yazi: sonuc, renk: etkin ? renk : 'line', dolgu: etkin ? renk + '-soft' : 'paper' });
      }
      return S.t(x, 20, 'Retirar de uso y notificar', ortada)
        + S.ok([ [x, 29], [x, 53]], { renk: 'muted' })
        + parca(S, `M${x} 55 l93 55 -93 55 -93 -55 Z`, 'basic-soft', 'basic')
        + S.t(x, 98, ['¿Reparación y', 'revisión', 'completadas?'], { a: 'middle', lh: 16 })
        + dal(-1, sol, 'No', ['Mantener fuera', 'de uso'], i === 1, 'warn')
        + dal(1, sag, 'Sí', ['Devolver', 'al servicio'], i === 2, 'ok');
    },
  });

  function tank(S, arizali) {
    const kenar = arizali ? 'crit' : 'basic';
    return parca(S, 'M-37 59 Q-37 32 0 30 Q37 32 37 59 V126 Q37 150 0 151 Q-37 150 -37 126Z', 'chip', kenar, 3)
      + parca(S, 'M-29 60 Q-29 39 0 38 Q29 39 29 60 V125 Q29 141 0 143 Q-29 140 -29 125Z', 'paper', 'muted', 1.5)
      + parca(S, 'M-28 87 Q-15 83 0 87 T28 87 V124 Q28 139 0 141 Q-28 139 -28 124Z', 'basic-soft', 'basic', 1.5)
      + parca(S, 'M-23 147 v10 h-9 M23 147 v10 h9 M-42 160 h84', 'none', 'ink', 3)
      + (arizali ? parca(S, 'M-8 62 l16 16 M8 62 l-16 16', 'none', 'crit', 3) : '');
  }
  function tup(S, x) {
    return grup(x, 0, parca(S, 'M-10 144 V96 Q-10 88 -4 84 V79 H4 V84 Q10 88 10 96 V144 Q10 150 0 150 Q-10 150 -10 144Z', 'basic-soft', 'basic')
      + parca(S, 'M-5 76 h10 M0 79 V65', 'none', 'ink', 2.5)
      + parca(S, 'M-6 99 v40', 'none', 'paper', 2.5));
  }
  function olcer(S, x, kapali) {
    return grup(x, 0, parca(S, 'M0 28 V36', 'none', 'ink')
      + S.daire(0, 19, 11, { dolgu: 'paper', renk: kapali ? 'crit' : 'ok', w: 2.5 })
      + parca(S, kapali ? 'M-4 15 l8 8 M4 15 l-8 8' : 'M-6 20 A6 6 0 0 1 6 20 M0 20 l3 -5', 'none', kapali ? 'crit' : 'ok'));
  }
  VIZ.fk17_oksijen = el => SEKIL.sahne(el, {
    baslik: 'Vigilancia de la cantidad de oxígeno y línea de suministro de reserva',
    vb: [640, 277], vbDar: [360, 277], hareket: true,
    secenek: secim('Pieza averiada', ['Primer medidor', 'Evaporador']),
    metin: p => p.secim === 'Primer medidor'
      ? 'Aunque un medidor falle, el segundo vigila la cantidad. El mismo evaporador suministra el gas. [[K6 s. 293]]'
      : 'Cuando el evaporador falla, el oxígeno hospitalario puede obtenerse de un colector de botellas situado en otro lugar. [[K6 s. 293]]',
    ciz: (S, t, p) => {
      const yedek = p.secim === 'Evaporador', x = S.w * .26, m = S.w * .72, cikis = S.w / 2;
      const asilHat = [ [x + 37, 67], [x + 53, 67], [x + 53, 216], [cikis, 216] ];
      const yedekHat = [ [m + 31, 65], [m + 48, 65], [m + 48, 216], [cikis, 216] ];
      const ortakHat = [ [cikis, 216], [cikis, 242] ];
      const boru = yol => S.cizgi(yol, { renk: 'muted', w: 7 }) + S.cizgi(yol, { renk: 'paper', w: 4 });
      return boru(asilHat) + boru(yedekHat) + boru(ortakHat)
        + grup(x, 0, tank(S, yedek) + olcer(S, -17, !yedek) + olcer(S, 17, false))
        + grup(m, 0, [-28, 0, 28].map(v => tup(S, v)).join('') + parca(S, 'M-29 65 H31', 'none', 'basic', 5))
        + S.akis(yedek ? yedekHat : asilHat, t, { renk: 'basic', n: 7, r: 3, hiz: .18 })
        + S.akis(ortakHat, t, { renk: 'basic', n: 2, r: 3, hiz: .6 })
        + S.t(x - 5, 187, 'Evaporador', ortada) + S.t(m - 5, 187, 'Colector', ortada)
        + S.t(cikis, 265, 'Red hospitalaria', ortada);
    },
  });

  const pompa = {
    'Elección habitual': 'Puede elegirse un flujo dentro del intervalo de funcionamiento. [[K6 s. 294]]',
    'Aviso': 'Para elegir un valor por encima del límite blando hay que confirmar expresamente la alarma. [[K6 s. 294]]',
    'Aviso confirmado': 'Una vez confirmado el aviso, puede elegirse un flujo por encima del límite blando. [[K6 s. 294]]',
    'Sobre el límite duro': 'No se puede seleccionar un flujo que supere el límite duro de flujo máximo definido en la biblioteca de fármacos. [[K6 s. 294]]',
  };
  VIZ.fk17_pompa = el => SEKIL.sahne(el, {
    baslik: 'Selección del flujo en el software de la bomba', vb: [640, 205], vbDar: [360, 205],
    secenek: secim('Elegir flujo', Object.keys(pompa)), metin: p => pompa[p.secim],
    ciz: (S, t, p) => {
      const x = u => 19 + (S.w - 38) * u, durum = Object.keys(pompa).indexOf(p.secim);
      const konum = x([.21, .58, .58, .88][durum]), sonuc = ['Seleccionable', 'Por confirmar', 'Seleccionable', 'Bloqueada'][durum];
      const esik = (u, ad, renk) => S.cizgi([ [x(u), 58], [x(u), 118]], { renk, w: 2 }) + S.t(x(u), 47, ad, ortada);
      let bant = '';
      for (const [a,b,renk] of [ [0,.42,'ok-soft'], [.42,.73,'warn-soft'], [.73,1,'crit-soft'] ]) {
        bant += S.kutu(x(a), 71, x(b)-x(a), 32, { dolgu: renk, renk: 'line', r: 0 });
      }
      for (let u = .75; u < .98; u += .04) {
        bant += S.cizgi([ [x(u), 100], [x(u+.025), 74]], { renk: 'crit', w: 1 });
      }
      return bant + esik(.42, 'Blando', 'warn') + esik(.73, 'Duro', 'crit')
        + parca(S, `M${konum} 105 l-6 13 h12Z`, 'accent', 'accent')
        + S.t(konum, 142, 'Petición', ortada)
        + S.ok([ [x(0), 159], [x(1), 159]], { renk: 'muted' })
        + S.t(x(0), 187, sonuc, { c: 'b', renk: ['ok','warn','ok','crit'][durum] })
        + S.t(x(1), 187, 'Flujo creciente', { a: 'end' });
    },
  });
  const hedefler = {
    'Centrado, denso': [false, false, 'La media está cerca del valor real y la dispersión es pequeña. [[K6 s. 295]]'],
    'Centrado, disperso': [false, true, 'Aunque las mediciones se repartan por una zona amplia, la media puede estar cerca del valor real. [[K6 s. 295]]'],
    'Desviado, denso': [true, false, 'Cuando las mediciones están próximas entre sí, la media queda lejos del valor real. [[K6 s. 295]]'],
    'Desviado, disperso': [true, true, 'Son grandes tanto la distancia de la media al valor real como la dispersión de las mediciones. [[K6 s. 295]]'],
  };
  VIZ.fk17_hedef = el => SEKIL.sahne(el, {
    baslik: 'El valor real es el centro de la diana', vb: [640, 244], vbDar: [360, 244],
    secenek: secim('Patrón de tiro', Object.keys(hedefler)), metin: p => hedefler[p.secim][2],
    ciz: (S, t, p) => {
      const [kaymis, daginik] = hedefler[p.secim], x = S.w / 2, y = 108;
      const dx = kaymis ? 37 : 0, aralik = daginik ? 31 : 6;
      let svg = [ [92, 'paper'], [69, 'basic-soft'], [45, 'paper'], [21, 'warn-soft'] ].map(([r, dolgu]) => S.daire(x, y, r, { renk: 'muted', dolgu })).join('');
      svg += S.cizgi([ [x - 9,y],[x + 9,y]], { renk: 'ink' }) + S.cizgi([ [x,y - 9],[x,y + 9]], { renk: 'ink' });
      for (const [a,b] of [ [-1,-.6],[1,.6],[-.6,1],[.6,-1]]) {
        svg += S.daire(x + dx + a * aralik, y + b * aralik, 3.5, { renk: 'accent', dolgu: 'accent' });
      }
      svg += parca(S, `M${x + dx} ${y - 4} l4 4 -4 4 -4 -4Z`, 'paper', 'clin', 2);
      return svg + S.t(x, 229, '+  Valor real     ◇  Media de los disparos', ortada);
    },
  });

  const kaymalar = {
    'Cero': [true, false, 'Con la misma entrada, la diferencia vertical entre las dos líneas se mantiene constante aunque la entrada aumente. [[K6 s. 296]]'],
    'Sensibilidad': [false, true, 'La diferencia entre la respuesta desplazada y la referencia aumenta en proporción a la entrada. [[K6 s. 296]]'],
    'Ambas': [true, true, 'Hay una diferencia cuando la entrada es cero y, a medida que la entrada aumenta, se suma un error proporcional a ella. [[K6 s. 296]]'],
  };
  VIZ.fk17_kayma = el => SEKIL.sahne(el, {
    baslik: 'Referencia y respuesta con deriva', vb: [640, 254], vbDar: [360, 254],
    secenek: secim('Tipo de deriva', Object.keys(kaymalar)),
    param: [{id: 'giris', ad: 'Entrada (baja → alta)', min: 0, max: 1, adim: .01, deger: .5}],
    metin: p => kaymalar[p.secim][2],
    ciz: (S, t, p) => {
      const [sifir, duyarlilik] = kaymalar[p.secim], x = u => 33 + (S.w - 75) * u;
      const referans = u => 206 - 95 * u;
      const yanit = u => referans(u) - (sifir ? 26 : 0) - (duyarlilik ? 40 * u : 0);
      const u = p.giris;
      return S.ok([ [33,206],[S.w-15,206]], {renk:'muted'})
        + S.ok([ [33,206],[33,26]], {renk:'muted'})
        + S.t(18,18,'Salida') + S.t(S.w-20,235,'Entrada', {a:'end'})
        + S.cizgi([ [x(0),referans(0)],[x(1),referans(1)]], {renk:'muted',kesik:true})
        + S.cizgi([ [x(0),yanit(0)],[x(1),yanit(1)]], {renk:'accent',w:3})
        + S.cizgi([ [x(u),referans(u)],[x(u),yanit(u)]], {renk:'clin',w:3})
        + S.daire(x(u),referans(u),4,{renk:'muted'}) + S.daire(x(u),yanit(u),4,{renk:'accent',dolgu:'accent'});
    },
  });

  VIZ.fk17_temas = el => SEKIL.cizim(el, {
    baslik: 'Lugar de contacto del instrumento con el paciente',
    giris: 'Cada punto indica el lugar de contacto de un instrumento. [[K6 s. 297]]',
    gorunumler: [{ ad: 'Lugares de contacto', resim: '../img/fizik/17-temas.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 150, y: 369, ad: 'Manguito · piel íntegra', metin: 'El manguito permanece sobre piel íntegra. [[K6 s. 297]]' },
        { x: 479, y: 510, ad: 'Endoscopio · mucosa', metin: 'La punta del endoscopio toca la mucosa que reviste la luz. [[K6 s. 297]]' },
        { x: 807, y: 481, ad: 'Instrumento quirúrgico · cavidad estéril', metin: 'El instrumento quirúrgico atraviesa la pared corporal y entra en una cavidad estéril. [[K6 s. 297]]' },
      ],
    }],
  });

  VIZ.fk17_otoklav = el => SEKIL.cizim(el, {
    baslik: 'Corte de un esterilizador de vapor cerrado',
    giris: 'En el autoclave, el agua hierve dentro de un sistema cerrado. [[K6 s. 298]]',
    gorunumler: [{ ad:'Corte lateral', resim:'../img/fizik/17-otoklav.webp', en:1024, boy:683, noktalar:[
      { x:350,y:532,ad:'Agua hirviendo',metin:'El agua de la cámara cerrada hierve y forma vapor. [[K6 s. 298]]' },
      { x:465,y:202,ad:'Vapor a presión',metin:'La temperatura del vapor es de unos 137 °C. [[K6 s. 298]]' },
      { x:686,y:105,ad:'Cámara cerrada',metin:'El agua hierve en el sistema cerrado a una presión de unos 35 psi (241 kPa). [[K6 s. 298]]' },
    ]}],
  });

  const ambalaj = {
    'Un solo paciente': 'La marca de uso múltiple en un solo paciente indica que el dispositivo puede emplearse en varios procedimientos en el mismo paciente. [[K6 s. 300]]',
    'No reutilizar': 'El dispositivo de un solo uso está diseñado para utilizarse una vez o durante un único procedimiento en un solo paciente. [[K6 s. 300]]',
    'Estéril': 'La marca «Estéril» indica que el dispositivo ha pasado por un proceso de esterilización. [[K6 s. 300]]',
    'Caducidad': 'Una vez pasada la fecha de caducidad, el dispositivo no se utiliza. [[K6 s. 300]]',
  };
  function baski(S, ad) {
    if (ad === 'No reutilizar') {
      return S.daire(0, 0, 25, { dolgu: 'paper', renk: 'ink', w: 2.8 })
        + '<text x="0" y="13" text-anchor="middle" fill="var(--ink)" font-size="37" font-weight="600">2</text>'
        + parca(S, 'M-18 18 L18 -18', 'none', 'ink', 3);
    }
    if (ad === 'Caducidad') {
      return parca(S, 'M-18 -24 H18 M-18 24 H18 M-13 -23 Q-13 -10 -4 -4 Q2 0 -4 5 Q-14 12 -13 23 H13 Q14 12 4 5 Q-2 0 4 -4 Q14 -12 13 -23 Z', 'paper', 'ink', 3)
        + parca(S, 'M-9 -15 H9 L0 -4 Z M-10 20 L0 11 L10 20 Z', 'ink', 'ink', 1);
    }
    if (ad === 'Estéril') {
      return parca(S, 'M-36 -12 H36 V12 H-36Z','paper','ink')
        + '<text x="0" y="6" text-anchor="middle" fill="var(--ink)" font-size="17" font-weight="700">STERILE</text>';
    }
    // Metin dökümünde glif bulunmadığından aynı kullanım kapsamını açık ifadeyle bas.
    return S.t(0, -3, ['Un solo paciente', 'Uso múltiple'], { a: 'middle', c: 'b k', lh: 17 });
  }
  VIZ.fk17_ambalaj = el => SEKIL.sahne(el, {
    baslik: 'Lectura de lo impreso en el envase de un producto sanitario', vb: [640, 222], vbDar: [360, 222],
    secenek: secim('Etiqueta modelo', ['No reutilizar', 'Un solo paciente', 'Estéril', 'Caducidad']), metin: p => ambalaj[p.secim],
    ciz: (S, t, p) => {
      const paket = S.w * .31, buyutec = S.w * .77;
      const isaret = baski(S, p.secim);
      return grup(paket, 105,
        parca(S, 'M-87 -75 L78 -78 L88 -68 L85 72 L-80 77 L-88 69Z', 'chip', 'muted')
        + parca(S, 'M-78 -66 L73 -68 Q79 -66 78 -57 L75 62 L-73 66Z', 'basic-soft', 'line')
        + parca(S, 'M-87 -75 L-72 -62 M78 -78 L71 -65 M-80 77 L-72 66 M85 72 L75 62', 'none', 'muted', 1)
        + parca(S, 'M-48 43 C-72 11 -58 -43 -18 -42 C27 -43 44 -13 30 5 C16 26 -31 22 -30 -5 C-29 -26 4 -30 10 -7', 'none', 'muted', 9)
        + parca(S, 'M-48 43 C-72 11 -58 -43 -18 -42 C27 -43 44 -13 30 5 C16 26 -31 22 -30 -5 C-29 -26 4 -30 10 -7', 'none', 'paper', 5)
        + parca(S, 'M-55 40 l8 -6 8 11 -10 7Z M5 -9 l10 -3 3 9 -10 3Z', 'chip', 'muted', 1.5)
        + parca(S, 'M-80 -70 L71 -72 M-76 71 L78 66', 'none', 'muted', 1)
        + parca(S, 'M-10 19 L73 16 L72 58 L-10 61Z', 'paper', 'muted', 1)
        + `<g transform="translate(32 39) scale(.58)">${isaret}</g>`)
        + S.cizgi([ [paket + 74, 131], [buyutec - 32, 66]], { renk: 'accent', kesik: true, w: 1.5 })
        + S.cizgi([ [paket + 74, 161], [buyutec - 24, 154]], { renk: 'accent', kesik: true, w: 1.5 })
        + S.daire(buyutec, 109, 54, { renk: 'accent', dolgu: 'paper', w: 2.5 })
        + grup(buyutec, 109, isaret)
        + S.t(paket, 209, 'Envase modelo', ortada) + S.t(buyutec, 209, 'Detalle de etiqueta', ortada);
    },
  });
})();
