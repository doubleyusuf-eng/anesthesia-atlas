(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sayi = (v, basamak = 2) => v.toLocaleString('en-GB', { maximumFractionDigits: basamak });
  const sicaklik = { id: 't', ad: 'Water temperature', min: 15, max: 16, adim: 0.1, deger: 16, birim: '°C' };
  const ozisi = { su: 4.18, demir: 0.450 };
  VIZ.fk04a_isi = (el) => SEKIL.grafik(el, {
    baslik: 'Heating one gram of a substance', vb: [560, 280], vbDar: [340, 255],
    x: { min: 15, max: 16, ad: 'Final temperature (°C)', adimlar: [15, 15.5, 16] },
    y: { min: 0, max: 4.18, ad: 'Heat (J)', adimlar: [0, 4.18] },
    secenek: { id: 'madde', ad: 'Substance', liste: [{ d: 'su', ad: 'Water' }, { d: 'demir', ad: 'Iron' }] },
    param: [{ ...sicaklik, ad: 'Final temperature' }],
    egriler: [{ f: (t, p) => ozisi[p.madde] * (t - 15) }],
    noktalar: (p) => [{ x: p.t, y: ozisi[p.madde] * (p.t - 15) }],
    okuma: (p) => 'From an initial 15 °C, the heat needed for 1 g of ' + (p.madde === 'su' ? 'Water' : 'Iron').toLowerCase() +
      ' is ' + sayi(ozisi[p.madde]) + ' × ' + sayi(p.t - 15) + ' = <b>' +
      sayi(ozisi[p.madde] * (p.t - 15), 3) + ' J</b>. [[K6 s. 57]]',
  });

  VIZ.fk04a_olcek = (el) => SEKIL.sahne(el, {
    baslik: 'Three temperature scales at the same liquid level', vb: [580, 300], vbDar: [360, 300],
    param: [{ id: 't', ad: 'Temperature', min: 0, max: 100, deger: 50, adim: 1, birim: '°C' }],
    ciz: (S, t, p) => {
      const y = 228 - 1.68 * p.t;
      const olcekler = [
        { ad: 'Kelvin', alt: 273, ust: 373, deger: p.t + 273, birim: 'K' },
        { ad: 'Celsius', alt: 0, ust: 100, deger: p.t, birim: '°C' },
        { ad: 'Fahrenheit', alt: 32, ust: 212, deger: 32 + 1.8 * p.t, birim: '°F' },
      ];
      const merkez = i => (i + 0.5) * S.w / 3 - 14;
      let svg = S.cizgi([ [merkez(0), y], [merkez(2), y] ], { renk: 'accent', kesik: true, soluk: true });
      for (const [i, skala] of olcekler.entries()) {
        const x = merkez(i);
        svg += S.t(x + 10, 20, skala.ad, { a: 'middle', c: 'b' });
        svg += `<g transform="translate(${x} 0)">
          <path d="M-8 239V47a8 8 0 0 1 16 0v192a16 16 0 1 1-16 0Z" fill="var(--c-basic-soft)" stroke="var(--muted)" stroke-width="2"/>
          <path d="M-4 243V${y}q4 -3 8 0v${243-y}a11 11 0 1 1-8 0Z" fill="var(--accent)"/>
          <path d="M-5 49v178" stroke="var(--paper)" stroke-width="1.5"/>
        </g>`;
        for (let j = 0; j <= 10; j++) {
          const h = 228 - j * 16.8;
          svg += S.cizgi([ [x + 10,h],[x + (j % 5 ? 16 : 22),h] ], { renk: 'muted', w: 1.4 });
        }
        svg += S.t(x + 25, 65, skala.ust) + S.t(x + 25, 233, skala.alt) +
          S.t(x + 10, 291, sayi(skala.deger) + ' ' + skala.birim, { a: 'middle', c: 'b', renk: 'accent' });
      }
      return svg;
    },
    metin: (p) => '<b>' + p.t + ' °C</b> corresponds to about ' + (p.t + 273) + ' K and ' + sayi(32 + 1.8 * p.t) + ' °F. [[K6 s. 58–59]]',
  });

  VIZ.fk04a_termometre = (el) => SEKIL.cizim(el, {
    baslik: 'Liquid expansion in a glass tube',
    giris: 'Select the liquid, the tip of the column and the glass tube. [[K6 s. 58]]',
    gorunumler: [{ ad: 'Side view in section', resim: '../img/fizik/04a-termometre.webp', en: 1024, boy: 342,
      noktalar: [
        { x: 73, y: 173, ad: 'Liquid', metin: 'In a glass thermometer, mercury can be used as the temperature-sensitive substance. [[K6 s. 58]]' },
        { x: 689, y: 169, ad: 'Tip of the liquid column', metin: 'As the liquid expands, the level of the liquid column changes in the glass tube. [[K6 s. 58]]' },
        { x: 875, y: 157, ad: 'Glass tube', metin: 'You can see the liquid expand inside the glass tube. [[K6 s. 58]]' },
      ] }],
  });

  // Aynı fincan kesiti, temas yüzeyini ve fincan çevresindeki ortamı görünür kılar.
  function fincan() {
    return `<g stroke-width="2">
      <path d="M118 72Q156 59 151 87Q149 107 121 112l-1 -8q22 -8 23 -18q1 -14 -22 -6Z" fill="var(--c-basic-soft)" stroke="var(--c-basic)"/>
      <path d="M22 66Q71 51 122 66l-6 58q-3 18 -21 19H50q-19 -2 -22 -20Z" fill="var(--c-basic-soft)" stroke="var(--c-basic)"/>
      <ellipse cx="72" cy="66" rx="50" ry="9" fill="var(--paper)" stroke="var(--c-basic)"/>
      <ellipse cx="72" cy="67" rx="43" ry="5" fill="var(--warn)" stroke="none"/>
      <path d="M34 81l4 37q2 12 12 14" fill="none" stroke="var(--paper)" stroke-width="4"/>
    </g>`;
  }
  function dalga(S, x1, x2, y, t, renk, w = 2) {
    const noktalar = Array.from({ length: 65 }, (_, i) => [
      x1 + (x2 - x1) * i / 64, y + 4 * Math.sin(2 * Math.PI * (i / 16 - t))
    ]);
    return S.ok(noktalar, { renk, w });
  }
  const aktarimMetni = {
    iletim: 'Energy is transferred between the touching particles, from the base of the cup to the table. [[K6 s. 59–60]]',
    tasinim: 'The air warmed by the cup rises. Colder air from the surroundings takes its place. [[K6 s. 60–61]]',
    isinim: 'Surfaces exchange radiation even in a vacuum. The net energy transfer is from the hot surface to the cold surface. [[K6 s. 61]]',
    sogurma: 'A black body absorbs all of the radiation falling on it. Dark-coloured objects are the best absorbers. A white object absorbs less. [[K6 s. 62]]',
  };
  VIZ.fk04a_aktarim = (el) => SEKIL.sahne(el, {
    baslik: 'Follow the heat transfer', vb: [480, 240], vbDar: [360, 240], hareket: true, sure: 4,
    secenek: { id: 'yol', ad: 'Event', liste: [
      { d: 'iletim', ad: 'Conduction' }, { d: 'tasinim', ad: 'Convection' },
      { d: 'isinim', ad: 'Radiation' }, { d: 'sogurma', ad: 'Absorption' },
    ] },
    ciz: (S, t, p) => {
      const orta = S.w / 2;
      if (p.yol === 'sogurma') {
        return ['Black body', 'White surface'].map((ad, i) => {
          const x = S.w * (i ? 0.74 : 0.26);
          let cizim = `<path d="M${x-52} 160l14 -10h94l-15 10Z" fill="${i ? '#fafaf6' : '#202122'}" stroke="var(--muted)"/>
            <path d="M${x-52} 160h93v16h-93Z" fill="${i ? '#f3f2ec' : '#272829'}" stroke="var(--muted)"/>`;
          cizim += `<g transform="translate(${x} 152) rotate(60)">` + dalga(S,-98,0,0,t,'warn') + '</g>';
          if (i) cizim += `<g transform="translate(${x} 152) rotate(-60)">` + dalga(S,0,78,0,t,'basic') + '</g>';
          return cizim + S.t(x, 211, ad, { a: 'middle', c: 'b' });
        }).join('') + S.t(orta, 30, 'Incident radiation', { a: 'middle' });
      }
      if (p.yol === 'isinim') {
        const sag = S.w - 50;
        let svg = '';
        for (const [x, renk] of [ [50,'warn'],[sag,'basic'] ]) {
          svg += `<ellipse cx="${x}" cy="119" rx="20" ry="58" fill="${S.renk(renk + '-soft')}" stroke="${S.renk(renk)}" stroke-width="2"/>
            <ellipse cx="${x+4}" cy="119" rx="13" ry="52" fill="${S.renk(renk)}"/>`;
        }
        return svg + dalga(S,73,sag-24,101,t,'warn',3) + dalga(S,sag-24,73,139,t,'basic') +
          S.t(orta, 60, 'Vacuum', { a: 'middle' }) + S.t(50, 207, 'Hot', { a: 'middle' }) +
          S.t(sag, 207, 'Cold', { a: 'middle' });
      }
      if (p.yol === 'tasinim') {
        const x = orta - 76;
        let svg = `<g transform="translate(${x} 69)">` + fincan() + '</g>';
        for (const yon of [-1, 1]) {
          const giris = [ [orta + yon*145,121],[orta + yon*124,134],[orta + yon*87,134],[orta + yon*49,117] ];
          const cikis = [ [orta + yon*42,113],[orta + yon*28,93],[orta + yon*21,68],[orta + yon*28,43] ];
          for (const [yol, renk] of [ [giris,'basic'],[cikis,'warn'] ]) {
            svg += S.ok(yol, { renk, w: 1.5 }) + S.akis(yol,t,{ renk, n: 4 });
          }
        }
        return svg + S.t(orta, 25, 'Warmed air', { a: 'middle', c: 'b' });
      }
      let svg = fincan() + S.cizgi([ [11,145],[155,145],[145,158],[11,158],[11,145] ], { renk:'muted', dolgu:'basic-soft' });
      const cx = S.w - (S.dar ? 90 : 125);
      svg += S.cizgi([ [95,144],[cx-61,95] ], { renk:'muted', w:1, kesik:true }) +
        S.cizgi([ [95,146],[cx-61,175] ], { renk:'muted', w:1, kesik:true });
      svg += S.daire(cx,129,70,{ dolgu:'paper',renk:'line' });
      for (let satir=0; satir<4; satir++) {
        for (let sutun=0; sutun<5; sutun++) {
          const faz = t * 2 * Math.PI + sutun * 1.4 - satir;
          const sicak = satir < 2;
          const x = cx + (sutun-2)*20 + Math.sin(faz)*(sicak ? 3 : 1.5);
          const y = 129 + (satir-1.5)*19 + Math.cos(faz)*2;
          svg += S.daire(x,y,7,{ dolgu:sicak?'warn-soft':'basic-soft', renk:sicak?'warn':'basic' });
        }
      }
      return svg + S.ok([ [cx+49,111],[cx+49,148] ],{renk:'accent'}) +
        S.t(76,196,'Cup and table',{a:'middle'}) + S.t(cx,224,'Contact surface',{a:'middle',c:'b'});
    },
    metin: (p) => aktarimMetni[p.yol],
  });

  VIZ.fk04a_battaniye = (el) => SEKIL.cizim(el, {
    baslik: 'Warm-air blanket', giris: 'Follow the air pathway from the fan to the blanket. [[K6 s. 61]]',
    gorunumler: [{ ad: 'Set-up', resim: '../img/fizik/04a-battaniye.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 98, y: 287, ad:'Fan', metin:'The fan pushes warm air towards the blanket. [[K6 s. 61]]' },
        { x: 308, y: 302, ad:'Air pathway', metin:'Warm air reaches the inflatable blanket along this pathway. [[K6 s. 61]]' },
        { x: 745, y: 235, ad:'Inflatable blanket', metin:'Warm air passing through the blanket warms the patient by convection. [[K6 s. 61]]' },
      ] }],
  });

  // Yatay konum ve eğri yükseklikleri şematiktir. K6 sayısal spektral güç vermez.
  const spektrum = {
    vucut: { tepe: 0.80, bas: 0.37, kuyruk: 0.24, yukseklik: 0.27, renk: 'basic', ad: 'Body', metin: 'At body temperature, emission is in the infrared region.' },
    akkor: { tepe: 0.56, bas: 0.20, kuyruk: 0.40, yukseklik: 0.56, renk: 'clin', ad: 'Hot object', metin: 'Above 800 K, it begins to glow at the red end of the visible band.' },
    gunes: { tepe: 0.30, bas: 0.01, kuyruk: 0.64, yukseklik: 0.94, renk: 'accent', ad: 'Sun', metin: 'At about 5000 K, the emission covers the visible band. With this broad wavelength distribution the Sun appears white.' },
  };
  function spektralProfil(x, kaynak) {
    // Kısa dalga boyu tarafı dik, uzun dalga boyu tarafı kuyrukludur.
    const genislik = x < kaynak.tepe ? kaynak.tepe - kaynak.bas : kaynak.kuyruk;
    const oran = 1 + (x - kaynak.tepe) / genislik;
    return oran > 0 ? kaynak.yukseklik * Math.exp(5 * (1 - 1 / oran - Math.log(oran))) : 0;
  }
  VIZ.fk04a_spektrum = (el) => SEKIL.grafik(el, {
    baslik: 'Spectral power distribution by temperature', vb: [580,310], vbDar: [360,285],
    x: { min: 0, max: 1.35, ad: 'Wavelength →' },
    y: { min: 0, max: 1.12, ad: 'Spectral power (schematic)' },
    secenek: { id: 'kaynak', ad: 'Highlighted source', liste: Object.entries(spektrum).map(([d,k]) => ({ d, ad:k.ad })) },
    bolgeler: () => [{ x1:0.17, x2:0.38, renk:'basic-soft' }],
    egriler: Object.entries(spektrum).flatMap(([id,k]) => [
      { f:x=>spektralProfil(x,k), renk:'muted', kesik:true, w:1.3, goster:p=>p.kaynak!==id },
      { f:x=>spektralProfil(x,k), renk:k.renk, w:3.5, goster:p=>p.kaynak===id },
    ]),
    ek: (S,p,X,Y) => {
      const k = spektrum[p.kaynak];
      return S.t(X(0.275),Y(1.04),'Visible',{a:'middle',c:'k'}) +
        S.t(X(0.81),Y(1.04),'Infrared',{a:'middle',c:'k'}) +
        S.t(X(0.17),Y(0)+19,'380',{a:'middle',c:'k'}) +
        S.t(X(0.38),Y(0)+19,'700 nm',{a:'middle',c:'k'}) +
        S.daire(X(k.tepe),Y(k.yukseklik),5,{dolgu:k.renk,renk:'paper'});
    },
    okuma: p => spektrum[p.kaynak].metin + ' [[K6 s. 63–64]]',
  });

  const goreliGuc = (t) => (t / 5000) ** 4;
  VIZ.fk04a_guc = (el) => SEKIL.grafik(el, {
    baslik:'Relative power emitted by a black body', vb:[560,285], vbDar:[350,260],
    x:{min:0,max:5000,ad:'Absolute temperature (K)',adimlar:[0,800,5000]},
    y:{min:0,max:1,ad:'Relative power',adimlar:[0,1]},
    param:[{id:'t',ad:'Black body',min:0,max:5000,adim:1,deger:800,birim:'K'}],
    egriler:[{f:goreliGuc}], noktalar:(p)=>[{x:p.t,y:goreliGuc(p.t)}],
    okuma:(p)=> 'Relative to the power the same surface emits at 5000 K, <b><i>P</i>/<i>P</i><sub>5000</sub> = (' + p.t + '/5000)⁴ = ' +
      (p.t > 0 && goreliGuc(p.t) < 0.00001 ? goreliGuc(p.t).toExponential(2) : sayi(goreliGuc(p.t), 6)) + '</b> olur. [[K6 s. 62–63]]',
  });
})();
