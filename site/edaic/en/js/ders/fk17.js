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
    baslik: 'Decision to return a faulty device to service', vb: [640, 267], vbDar: [360, 267], oto: false,
    adimlar: [
      { ad: 'Assessment', metin: 'The device is withdrawn from use immediately. The circumstances of the fault are reported to clinical engineering through the appropriate form or portal. [[K6 s. 291]]' },
      { ad: 'Awaiting check', metin: 'If repair or checking is incomplete, the device stays out of use. Return to the manufacturer or disposal may be needed. [[K6 s. 291]]' },
      { ad: 'Check complete', metin: 'Once clinical engineering has checked the device after repair, it can be used again. [[K6 s. 291]]' },
    ],
    ortak: (S, i) => {
      const x = S.w / 2, sol = S.w / 4, sag = S.w - sol;
      function dal(yon, hedef, ad, sonuc, etkin, renk) {
        const kol = x + yon * 93;
        return S.ok([ [kol, 110], [hedef, 110], [hedef, 193]], { renk: etkin ? renk : 'muted', w: etkin ? 3.5 : 1.6 })
          + S.t(hedef + yon * 9, 164, ad, { a: yon < 0 ? 'end' : 'start' })
          + S.kutu(hedef - 77, 196, 154, 48, { yazi: sonuc, renk: etkin ? renk : 'line', dolgu: etkin ? renk + '-soft' : 'paper' });
      }
      return S.t(x, 20, 'Withdraw and report', ortada)
        + S.ok([ [x, 29], [x, 53]], { renk: 'muted' })
        + parca(S, `M${x} 55 l93 55 -93 55 -93 -55 Z`, 'basic-soft', 'basic')
        + S.t(x, 98, ['Repair and', 'kontrol', 'check done?'], { a: 'middle', lh: 16 })
        + dal(-1, sol, 'No', ['Out of use', 'tut'], i === 1, 'warn')
        + dal(1, sag, 'Yes', ['Return to', 'service'], i === 2, 'ok');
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
    baslik: 'Oxygen level monitoring and the backup supply line',
    vb: [640, 277], vbDar: [360, 277], hareket: true,
    secenek: secim('Faulty part', ['First gauge', 'Evaporator']),
    metin: p => p.secim === 'First gauge'
      ? 'Even if one gauge fails, the second gauge monitors the quantity. The same evaporator supplies the gas. [[K6 s. 293]]'
      : 'If the evaporator fails, hospital oxygen can be supplied from the cylinder manifold in a separate location. [[K6 s. 293]]',
    ciz: (S, t, p) => {
      const yedek = p.secim === 'Evaporator', x = S.w * .26, m = S.w * .72, cikis = S.w / 2;
      const asilHat = [ [x + 37, 67], [x + 53, 67], [x + 53, 216], [cikis, 216] ];
      const yedekHat = [ [m + 31, 65], [m + 48, 65], [m + 48, 216], [cikis, 216] ];
      const ortakHat = [ [cikis, 216], [cikis, 242] ];
      const boru = yol => S.cizgi(yol, { renk: 'muted', w: 7 }) + S.cizgi(yol, { renk: 'paper', w: 4 });
      return boru(asilHat) + boru(yedekHat) + boru(ortakHat)
        + grup(x, 0, tank(S, yedek) + olcer(S, -17, !yedek) + olcer(S, 17, false))
        + grup(m, 0, [-28, 0, 28].map(v => tup(S, v)).join('') + parca(S, 'M-29 65 H31', 'none', 'basic', 5))
        + S.akis(yedek ? yedekHat : asilHat, t, { renk: 'basic', n: 7, r: 3, hiz: .18 })
        + S.akis(ortakHat, t, { renk: 'basic', n: 2, r: 3, hiz: .6 })
        + S.t(x - 5, 187, 'Evaporator', ortada) + S.t(m - 5, 187, 'Manifold', ortada)
        + S.t(cikis, 265, 'Hospital pipeline', ortada);
    },
  });

  const pompa = {
    'Usual choice': 'A flow rate within the operating range can be selected. [[K6 s. 294]]',
    'Warning': 'Selecting a value above the soft limit requires a deliberate override of the alarm. [[K6 s. 294]]',
    'Warning acknowledged': 'Once the warning is acknowledged, a flow rate above the soft limit can be selected. [[K6 s. 294]]',
    'Beyond the hard limit': 'The pump prevents selection of a flow rate above the hard upper limit set in the drug library. [[K6 s. 294]]',
  };
  VIZ.fk17_pompa = el => SEKIL.sahne(el, {
    baslik: 'Flow selection in the pump software', vb: [640, 205], vbDar: [360, 205],
    secenek: secim('Flow selection', Object.keys(pompa)), metin: p => pompa[p.secim],
    ciz: (S, t, p) => {
      const x = u => 19 + (S.w - 38) * u, durum = Object.keys(pompa).indexOf(p.secim);
      const konum = x([.21, .58, .58, .88][durum]), sonuc = ['Selectable', 'Awaiting acknowledgement', 'Selectable', 'Selection blocked'][durum];
      const esik = (u, ad, renk) => S.cizgi([ [x(u), 58], [x(u), 118]], { renk, w: 2 }) + S.t(x(u), 47, ad, ortada);
      let bant = '';
      for (const [a,b,renk] of [ [0,.42,'ok-soft'], [.42,.73,'warn-soft'], [.73,1,'crit-soft'] ]) {
        bant += S.kutu(x(a), 71, x(b)-x(a), 32, { dolgu: renk, renk: 'line', r: 0 });
      }
      for (let u = .75; u < .98; u += .04) {
        bant += S.cizgi([ [x(u), 100], [x(u+.025), 74]], { renk: 'crit', w: 1 });
      }
      return bant + esik(.42, 'Soft', 'warn') + esik(.73, 'Hard', 'crit')
        + parca(S, `M${konum} 105 l-6 13 h12Z`, 'accent', 'accent')
        + S.t(konum, 142, 'Request', ortada)
        + S.ok([ [x(0), 159], [x(1), 159]], { renk: 'muted' })
        + S.t(x(0), 187, sonuc, { c: 'b', renk: ['ok','warn','ok','crit'][durum] })
        + S.t(x(1), 187, 'Increasing flow', { a: 'end' });
    },
  });
  const hedefler = {
    'Centred, tight': [false, false, 'The mean is close to the true value and the scatter is small. [[K6 s. 295]]'],
    'Centred, scattered': [false, true, 'Even if the measurements are spread over a wide area, the mean can be close to the true value. [[K6 s. 295]]'],
    'Shifted, tight': [true, false, 'The measurements are close to one another while the mean is far from the true value. [[K6 s. 295]]'],
    'Shifted, scattered': [true, true, 'Both the distance of the mean from the true value and the scatter of the measurements are large. [[K6 s. 295]]'],
  };
  VIZ.fk17_hedef = el => SEKIL.sahne(el, {
    baslik: 'The true value is the centre of the target', vb: [640, 244], vbDar: [360, 244],
    secenek: secim('Shot pattern', Object.keys(hedefler)), metin: p => hedefler[p.secim][2],
    ciz: (S, t, p) => {
      const [kaymis, daginik] = hedefler[p.secim], x = S.w / 2, y = 108;
      const dx = kaymis ? 37 : 0, aralik = daginik ? 31 : 6;
      let svg = [ [92, 'paper'], [69, 'basic-soft'], [45, 'paper'], [21, 'warn-soft'] ].map(([r, dolgu]) => S.daire(x, y, r, { renk: 'muted', dolgu })).join('');
      svg += S.cizgi([ [x - 9,y],[x + 9,y]], { renk: 'ink' }) + S.cizgi([ [x,y - 9],[x,y + 9]], { renk: 'ink' });
      for (const [a,b] of [ [-1,-.6],[1,.6],[-.6,1],[.6,-1]]) {
        svg += S.daire(x + dx + a * aralik, y + b * aralik, 3.5, { renk: 'accent', dolgu: 'accent' });
      }
      svg += parca(S, `M${x + dx} ${y - 4} l4 4 -4 4 -4 -4Z`, 'paper', 'clin', 2);
      return svg + S.t(x, 229, '+  True value     ◇  Shot mean', ortada);
    },
  });

  const kaymalar = {
    'Zero': [true, false, 'Compare the two lines at each input value. The vertical gap stays the same as the input increases. [[K6 s. 296]]'],
    'Sensitivity': [false, true, 'The difference between the drifted response and the reference increases in proportion to the input. [[K6 s. 296]]'],
    'Together': [true, true, 'There is an offset at zero input. As the input increases, an additional error grows in proportion to it. [[K6 s. 296]]'],
  };
  VIZ.fk17_kayma = el => SEKIL.sahne(el, {
    baslik: 'Reference response and response after drift', vb: [640, 254], vbDar: [360, 254],
    secenek: secim('Type of drift', Object.keys(kaymalar)),
    param: [{id: 'giris', ad: 'Input level (low → high)', min: 0, max: 1, adim: .01, deger: .5}],
    metin: p => kaymalar[p.secim][2],
    ciz: (S, t, p) => {
      const [sifir, duyarlilik] = kaymalar[p.secim], x = u => 33 + (S.w - 75) * u;
      const referans = u => 206 - 95 * u;
      const yanit = u => referans(u) - (sifir ? 26 : 0) - (duyarlilik ? 40 * u : 0);
      const u = p.giris;
      return S.ok([ [33,206],[S.w-15,206]], {renk:'muted'})
        + S.ok([ [33,206],[33,26]], {renk:'muted'})
        + S.t(18,18,'Output') + S.t(S.w-20,235,'Input', {a:'end'})
        + S.cizgi([ [x(0),referans(0)],[x(1),referans(1)]], {renk:'muted',kesik:true})
        + S.cizgi([ [x(0),yanit(0)],[x(1),yanit(1)]], {renk:'accent',w:3})
        + S.cizgi([ [x(u),referans(u)],[x(u),yanit(u)]], {renk:'clin',w:3})
        + S.daire(x(u),referans(u),4,{renk:'muted'}) + S.daire(x(u),yanit(u),4,{renk:'accent',dolgu:'accent'});
    },
  });

  VIZ.fk17_temas = el => SEKIL.cizim(el, {
    baslik: 'Where the instrument contacts the patient',
    giris: 'Each point shows the site of contact of an instrument. [[K6 s. 297]]',
    gorunumler: [{ ad: 'Sites of contact', resim: '../img/fizik/17-temas.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 150, y: 369, ad: 'Cuff · intact skin', metin: 'The cuff stays on intact skin. [[K6 s. 297]]' },
        { x: 479, y: 510, ad: 'Endoscope · mucosa', metin: 'The tip of the endoscope touches the mucosa lining the lumen. [[K6 s. 297]]' },
        { x: 807, y: 481, ad: 'Surgical instrument · sterile cavity', metin: 'The surgical instrument passes through the body wall and enters a sterile cavity. [[K6 s. 297]]' },
      ],
    }],
  });

  VIZ.fk17_otoklav = el => SEKIL.cizim(el, {
    baslik: 'Cross-section of a closed steam steriliser',
    giris: 'In the autoclave, water boils within a closed system. [[K6 s. 298]]',
    gorunumler: [{ ad:'Cross-section (side view)', resim:'../img/fizik/17-otoklav.webp', en:1024, boy:683, noktalar:[
      { x:350,y:532,ad:'Boiling water',metin:'Water in the closed chamber boils and forms steam. [[K6 s. 298]]' },
      { x:465,y:202,ad:'Pressurised steam',metin:'The steam temperature is about 137 °C. [[K6 s. 298]]' },
      { x:686,y:105,ad:'Closed chamber',metin:'Water boils in the closed system at a pressure of about 35 psi (241 kPa). [[K6 s. 298]]' },
    ]}],
  });

  const ambalaj = {
    'Single patient': 'The single-patient multiple-use mark indicates that the device can be used for more than one procedure on the same patient. [[K6 s. 300]]',
    'Do not reuse': 'A single-use device is designed to be used once, or for a single procedure on a single patient. [[K6 s. 300]]',
    'Sterile': 'The sterile mark states that the device has undergone a sterilisation process. [[K6 s. 300]]',
    'Expiry': 'The device is not used after the expiry date has passed. [[K6 s. 300]]',
  };
  function baski(S, ad) {
    if (ad === 'Do not reuse') {
      return S.daire(0, 0, 25, { dolgu: 'paper', renk: 'ink', w: 2.8 })
        + '<text x="0" y="13" text-anchor="middle" fill="var(--ink)" font-size="37" font-weight="600">2</text>'
        + parca(S, 'M-18 18 L18 -18', 'none', 'ink', 3);
    }
    if (ad === 'Expiry') {
      return parca(S, 'M-18 -24 H18 M-18 24 H18 M-13 -23 Q-13 -10 -4 -4 Q2 0 -4 5 Q-14 12 -13 23 H13 Q14 12 4 5 Q-2 0 4 -4 Q14 -12 13 -23 Z', 'paper', 'ink', 3)
        + parca(S, 'M-9 -15 H9 L0 -4 Z M-10 20 L0 11 L10 20 Z', 'ink', 'ink', 1);
    }
    if (ad === 'Sterile') {
      return parca(S, 'M-36 -12 H36 V12 H-36Z','paper','ink')
        + '<text x="0" y="6" text-anchor="middle" fill="var(--ink)" font-size="17" font-weight="700">STERILE</text>';
    }
    // Metin dökümünde glif bulunmadığından aynı kullanım kapsamını açık ifadeyle bas.
    return S.t(0, -3, ['Single patient', 'Multiple use'], { a: 'middle', c: 'b k', lh: 17 });
  }
  VIZ.fk17_ambalaj = el => SEKIL.sahne(el, {
    baslik: 'Reading the print on medical device packaging', vb: [640, 222], vbDar: [360, 222],
    secenek: secim('Label example', ['Do not reuse', 'Single patient', 'Sterile', 'Expiry']), metin: p => ambalaj[p.secim],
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
        + S.t(paket, 209, 'Example package', ortada) + S.t(buyutec, 209, 'Label detail', ortada);
    },
  });
})();
