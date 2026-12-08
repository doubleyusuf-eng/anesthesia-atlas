(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sayi = n => n.toLocaleString('en-GB', { maximumFractionDigits: 3 });
  const boyut = { vb: [560, 224], vbDar: [320, 224] };

  function secim(ad, secenekler) {
    return { id: 'kip', ad, liste: secenekler.map(([d, ad]) => ({ d, ad })) };
  }

  const direncler = { ciplak: 1500, ayakkabi: 240000, yuksek: 10000 };
  const miliamper = (v, kip) => 1000 * v / direncler[kip];
  VIZ.fk20_akim = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Voltage and shock current',
    secenek: secim('Current path', [ ['ciplak', 'Barefoot'], ['ayakkabi', 'Wearing shoes'], ['yuksek', 'High resistance (table value)']]),
    param: [{ id: 'v', ad: 'Contact voltage', min: 0, max: 240, deger: 240, adim: 1, birim: 'V' }],
    x: { min: 0, max: 240, ad: 'Voltage (V)', adimlar: [0, 100, 240] },
    y: { min: 0, max: 160, ad: 'Current (mA)', adimlar: [0, 100, 160] },
    egriler: [{ f: (v, p) => miliamper(v, p.kip), renk: 'clin' }],
    noktalar: p => [{ x: p.v, y: miliamper(p.v, p.kip) }],
    okuma: p => `At a voltage of ${p.v} V and a resistance of ${sayi(direncler[p.kip])} Ω, I = V / R gives ${sayi(miliamper(p.v, p.kip))} mA. [[K6 s. 329–331]]`,
  });

  // Devrelerin ve kesitlerin çizim alanı 360 birimdir.
  function sahne(el, ayar) {
    return SEKIL.sahne(el, {
      ...ayar, hareket: true, vb: [404, 228], vbDar: [360, 228],
      ciz: (S, t, p) => `<g transform="translate(${(S.w - 360) / 2} 0)">${ayar.ciz(S,t,p)}</g>`,
    });
  }

  function yol(S, d, renk = 'ink', dolgu = 'none', w = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function ad(S, x, y, yazi, renk = 'ink') {
    return S.t(x, y, yazi, { a: 'middle', c: 'k b', renk });
  }
  function iz(S, noktalar, t, renk, n = 5) {
    return S.cizgi(noktalar, { renk, w: 2.5 }) + S.akis(noktalar, t, { renk, n, r: 3, hiz: 0.32 });
  }
  function zemin(S, x, y) {
    return yol(S, `M${x} ${y-11}v11 m-12 0h24 m-20 5h16 m-12 5h8`, 'muted');
  }
  function sargi(S, x, adet, yon, renk) {
    const h = 88 / adet;
    return yol(S, `M${x} 64` + `q${yon*22} ${h/2} 0 ${h}`.repeat(adet), renk, 'none', 3);
  }
  function ampul(S, x, y, acik) {
    return `<g transform="translate(${x} ${y})">` +
      yol(S, 'M-8 14C-8 7 -18 5 -18 -7a18 18 0 1 1 36 0c0 12 -10 14 -10 21Z', 'ink', acik ? 'warn-soft' : 'paper') +
      yol(S, 'M-8 14h16v8l-4 4h-8l-4 -4Z', 'muted','line') +
      yol(S, 'M-8 17h16m-15 4h14M-4 13v-13l4 4 4 -4v13', 'muted','none',1.4) + '</g>';
  }

  VIZ.fk20_izolasyon = el => sahne(el, {
    baslik: 'Separation of the mains and the patient circuit',
    secenek: secim('Supply', [ ['trafo','Isolation transformer'], ['pil','Battery'] ]),
    ciz(S,t,{kip}) {
      const pil = kip === 'pil';
      // Alternatif akımın yönü iki devrede de periyodik olarak değişir.
      const faz = 2 + Math.sin(t*3);
      const sol = pil ? 77 : 187;
      let s = iz(S, [ [sol,64],[sol,43],[264,43],[264,129],[286,129] ], pil ? t : faz, 'clin')
        + iz(S, [ [294,137],[294,171],[sol,171],[sol,152] ], pil ? t : faz,'clin')
        + ampul(S,294,111,true) + ad(S,285,201,'Patient circuit','clin');
      if (pil) return s + yol(S,'M77 64v37m-19 0h38m-30 10h22m-11 0v41','basic','none',3)
        + ad(S,76,201,'Battery','basic') + S.t(102,99,'+', {renk:'basic'});
      return s + iz(S, [ [147,64],[147,43],[47,43],[47,87] ],faz,'basic')
        + iz(S, [ [47,128],[47,171],[147,171],[147,152] ],faz,'basic')
        + S.daire(47,108,20,{renk:'basic',dolgu:'basic-soft'})
        + yol(S,'M33 108q7 -17 14 0t14 0','basic')
        + sargi(S,147,8,1,'basic') + sargi(S,187,4,-1,'clin')
        + yol(S,'M165 59v98m5 -98v98','muted','none',2.5)
        + ad(S,67,201,'Mains','basic') + ad(S,165,23,'Separate windings');
    },
    metin: ({kip}) => kip === 'pil' ? 'The battery supplies the patient circuit at low voltage. Regular recharging or replacement is needed. [[K6 s. 330]]'
      : 'The primary and secondary are separate circuits. A step-down transformer gives a lower voltage on the patient side. [[K6 s. 330]]',
  });

  // Lamba gövdesine dokunan el ve yatağa dayanan önkol, şematik yan görünüm.
  function kol(S) {
    return yol(S,'M151 100q-6 -2 -5 -7t8 -5l32 11 -9 -12q-3 -6 2 -8t9 3l18 20q10 6 16 15l51 19 -9 23 -62 -20q-10 -4 -16 -15l-25 -8q-6 -2 -4 -8l-6 -2Z','muted','clin-soft')
      + yol(S,'M155 101l22 8m-17 -1l14 5m12 -14l10 8','muted','none',1.2);
  }

  VIZ.fk20_toprak = el => sahne(el, {
    baslik:'Fault in the lamp casing and AC leakage in an insulated wire',
    secenek:secim('Connection',[ ['saglam','Earthed casing'], ['kopuk','Unearthed casing'], ['ac','Capacitive leakage'] ]),
    ciz(S,t,{kip}) {
      const ac = kip === 'ac', saglam = kip === 'saglam';
      const faz = 2 + Math.sin(3*t);
      const hasta = [ [146,93],[183,105],[207,125],[257,149],[255,162],[304,162],[304,184] ];
      let s = yol(S,'M234 157h87a5 5 0 0 1 0 10h-87a5 5 0 0 1 0 -10Zm67 10h6v18h-6Z','muted','line')
        + zemin(S,304,195) + kol(S) + ad(S,291,121,'Bed');
      if (ac) {
        // İletken kesiti: metal çekirdek bütünüyle yalıtkan bir kılıf içinde.
        s += yol(S,'M22 73l126 12q7 1 6 8t-7 8L21 89q-9 -1 -7 -9t8 -7Z','basic','basic-soft')
          + yol(S,'M18 80l128 13','basic','none',3)
          + yol(S,'M91 59l14 8 4 15','muted','none',1)
          + ad(S,75,52,'Insulating sheath')
          + yol(S,'M127 94l11 1m-12 5l11 1','accent','none',2)
          + iz(S,hasta,faz,'accent',4);
      } else {
        // Kol ve metal başlık kesiti; fazın açık ucu başlığın iç duvarına değiyor.
        s += yol(S,'M28 161q0 -9 9 -10l26 -3V77q0 -7 5 -10l35 -22 6 9 -35 25v69l17 4q7 2 7 9Z','muted','line')
          + ampul(S,121,91,true)
          + yol(S,'M101 54q15 -9 29 7l19 30q-24 12 -53 6l3 -32Z','basic','basic-soft')
          + yol(S,'M100 95q25 3 45 -6','basic','none',1)
          + ad(S,98,24,'Lamp casing');
        const besleme = [ [15,137],[67,137],[67,77],[102,54],[116,57] ];
        const govde = saglam ? [ [116,57],[104,51],[70,74],[70,145],[40,145],[40,184] ]
          : [ [116,57],[130,64],[146,90],[146,93],...hasta.slice(1) ];
        s += iz(S,besleme,faz,'warn',3) + iz(S,govde,faz,saglam ? 'ok' : 'warn',7)
          + yol(S,'M113 58l5 -7 -1 6 5 -2 -7 9','crit','warn-soft',1.5)
          + zemin(S,40,195);
        if (!saglam) s += yol(S,'M70 145H51l-4 -5m-7 16v28','muted');
        s += ad(S,23,122,'Live','warn') + ad(S,209,44,'Fault point','crit')
          + yol(S,'M172 49l-25 1 -23 6','muted','none',1);
      }
      return s + ad(S,180,219,ac ? 'Capacitive leakage across the insulation' : saglam ? 'Fault current → protective conductor' : 'Fault current → hand → bed',saglam ? 'ok' : 'accent');
    },
    metin:({kip}) => ({
      saglam:'The fault current, starting at the point where the live wire touches the casing, returns to earth through the low-resistance protective conductor. [[K6 s. 332–333]]',
      kopuk:'When the protective conductor breaks, a patient who touches the lamp casing and the earthed bed becomes part of the return path. [[K6 s. 332–333]]',
      ac:'An insulating sheath remains between the metal wire and the finger. Alternating voltage can produce a small leakage current across this capacitive connection. [[K6 s. 334–335]]',
    })[kip],
  });

  VIZ.fk20_rcd = el => sahne(el, {
    baslik:'Fuse melting and opening of RCD contacts', sure:5, dongu:false,
    secenek:secim('Situation',[ ['normal','Normal operation'],['sigorta','Earth intact'],['rcd','Earth broken'] ]),
    ciz(S,t,{kip}) {
      const ariza = kip !== 'normal', sigorta = kip === 'sigorta', kesildi = ariza && t >= 2;
      const tel = (pts, renk, n) => kesildi ? S.cizgi(pts,{renk:'muted'}) : iz(S,pts,t,renk,n);
      let s = ad(S,118,24,sigorta ? 'Fuse wire' : 'RCD contacts')
        + ad(S,299,24,'Lamp') + ampul(S,301,101,!kesildi)
        + tel([ [25,60],[85,60] ],'clin',4)
        + tel([ [146,60],[334,60],[334,119],[309,119] ],'clin',5)
        + tel([ [301,127],[301,146],[146,146] ],'basic',4)
        + tel([ [85,146],[25,146] ],'basic',3)
        + S.t(21,49,'Live',{c:'k'}) + S.t(21,169,'Neutral',{c:'k'});
      if (sigorta) {
        s += yol(S,'M84 49h63v22H84Z','muted','basic-soft')
          + yol(S,kesildi ? 'M85 60h15l8 -4m17 8l8 -4h14' : 'M85 60h14q9 -7 17 0t17 0h14','clin')
          + yol(S,'M85 146h61','basic');
      } else {
        for (const y of [60,146]) {
          s += yol(S,`M85 ${y}l61 ${kesildi ? -20 : 0}`,'muted','none',3)
            + S.daire(85,y,4,{renk:'ink'}) + S.daire(146,y,4,{renk:'ink'});
        }
        s += S.cizgi([ [115,kesildi ? 50 : 60],[115,kesildi ? 136 : 146] ],{renk:'muted',kesik:true,w:1});
      }
      if (ariza) {
        s += tel([ [264,60],[264,186] ],'warn',4) + zemin(S,264,196)
          + ad(S,202,181,sigorta ? 'Earth wire' : 'Patient path','warn');
      }
      return s + ad(S,155,216,kesildi ? (sigorta ? 'Fuse blown' : 'Contacts open') : ariza ? 'Fault current' : 'Live current = neutral current',kesildi ? 'warn' : 'basic');
    },
    metin: ({kip},t) => kip === 'normal' ? 'In normal operation the current entering through the live wire returns through the neutral. [[K6 s. 336]]'
      : kip === 'sigorta' ? (t >= 2 ? 'When the wire melts, the live path opens and the current is cut off.' : 'Contact of the live wire with an earthed casing produces a large fault current and the fuse wire heats up.') + ' [[K6 s. 335]]'
      : (t >= 2 ? 'The RCD detects the difference between the live and neutral currents and cuts the supply.' : 'With a broken earth wire, leakage returning through the patient reduces the current returning through the neutral.') + ' [[K6 s. 335–336]]',
  });

  VIZ.fk20_sinif = el => {
    const resim = { resim:'../img/fizik/20-mikrosok.webp', en:1024, boy:683 };
    const cikis = { x:994, y:510, ad:'Left index finger', metin:'In both examples the exit point of the current is the left index finger. [[K6 s. 337]]' };
    const temizle = SEKIL.cizim(el, {
      baslik:'Entry and exit points in microshock',
      giris:'The dashed trace shows the possible current path. Choose the entry and exit points. [[K6 s. 337]]',
      gorunumler:[
        { ...resim, ad:'Central venous catheter', noktalar:[
          { x:151,y:152,ad:'Catheter connection',metin:'Current entering through the catheter can bypass the high resistance of the skin and approach the heart. [[K6 s. 337]]' },
          { x:365,y:345,ad:'Heart',metin:'A current as small as 50 μA reaching the heart directly can cause ventricular fibrillation. [[K6 s. 337]]' },
          cikis,
        ] },
        { ...resim, ad:'Finger contact', kirp:[754,360,270,270], noktalar:[
          { x:944,y:439,ad:'Left thumb',metin:'Current entering through the thumb and leaving through the index finger of the same hand follows a local path in the hand. [[K6 s. 337]]' },
          cikis,
        ] },
      ],
    });
    // Kit nokta seçildiğinde SVG'yi yeniden kurar. Yolu resim ile noktalar arasına yerleştir.
    function yoluCiz() {
      const svg = el.querySelector('.sk-cz-svg');
      if (svg.querySelector('.fk20-akim-izi')) return;
      const yerel = el.querySelector('[data-g="1"]').getAttribute('aria-pressed') === 'true';
      const d = yerel ? 'M944 439 Q927 463 901 482 Q930 494 994 510'
        : 'M151 152 Q182 137 218 115 T252 100 Q277 107 292 175 T303 286 Q309 319 365 345 Q432 307 538 308 Q564 366 606 474 Q686 513 814 524 Q887 499 994 510';
      svg.querySelector('image').insertAdjacentHTML('afterend',
        '<g class="fk20-akim-izi" pointer-events="none" fill="none" stroke-linecap="round">' +
        '<path d="' + d + '" stroke="var(--paper)" stroke-width="6"/>' +
        '<path d="' + d + '" stroke="var(--c-clin)" stroke-width="3.4" stroke-dasharray="9 6"/></g>');
    }
    yoluCiz();
    el.addEventListener('click', yoluCiz);
    el.addEventListener('keydown', yoluCiz);
    return () => {
      el.removeEventListener('click', yoluCiz);
      el.removeEventListener('keydown', yoluCiz);
      temizle();
    };
  };

  VIZ.fk20_statik = el => sahne(el, {
    baslik:'Friction, charge separation and charge dissipation', sure:8,
    secenek:secim('Hava',[ ['kuru','Dry'], ['nemli','Humid'] ]),
    ciz(S,t,{kip}) {
      const temas = t < 3, nemli = kip === 'nemli';
      const kayma = temas ? 11*Math.sin(2*Math.PI*t) : 0;
      const yukselme = S.clamp(t-3,0,1);
      const dy = -26*yukselme;
      const kalan = nemli ? 1-S.clamp((t-4)/3,0,1) : 1;
      let s = yol(S,'M28 155h304v19H28Z','basic','basic-soft');
      for(let x=30;x<330;x+=7) s += yol(S,`M${x} 155q-4 -11 0 -11t5 11`,'basic','none',1.5);
      let ayak = yol(S,'M84 37l47 1 -1 38q5 10 20 15l34 11 28 4q22 2 27 18l-2 9H65l-2 -15 7 -39 11 -3Z','muted','basic-soft')
        + yol(S,'M69 79q13 11 32 10l13 -13 17 1q9 14 28 20l36 12 20 -2q21 4 23 20H65Z','basic','paper')
        + yol(S,'M64 125q67 7 110 5 43 0 65 -8l-1 13q-7 8 -57 8l-116 -4Z','basic','basic-soft')
        + yol(S,'M140 91l-8 7m18 -4l-8 7m18 -4l-8 7','muted');
      for (let i=0;i<6;i++) {
        const x = 83 + 26*i;
        // Ardışık temaslarda elektron halıdan tabana geçerken karşı yük yerinde kalır.
        const aktarim = S.clamp((t - 0.43*i)*2.5,0,1);
        if (aktarim <= 0 || kalan <= 0) continue;
        s += `<g opacity="${kalan}">${ad(S,x,170,'+','accent')}</g>`;
        if (aktarim < 1) {
          const y = S.lerp(155,135,aktarim);
          s += ad(S,x+kayma*aktarim,y,'−','clin');
        } else {
          ayak += `<g opacity="${kalan}">${ad(S,x,137,'−','clin')}</g>`;
        }
      }
      s += `<g transform="translate(${kayma} ${dy})">${ayak}</g>`;
      const evre = temas ? 'Friction and electron transfer'
        : yukselme < 1 ? 'Surfaces separating'
        : nemli ? 'Surface charges dissipating' : 'Opposite charges remain on the surfaces';
      return s + ad(S,284,58,'Sole') + yol(S,`M275 64L237 ${123+dy}`,'muted','none',1)
        + ad(S,289,197,'Nylon carpet','basic') + ad(S,157,217,evre,nemli ? 'basic' : 'clin');
    },
    metin:({kip}) => kip === 'kuru' ? 'Friction transfers electrons from one surface to the other. In dry air opposite charges can accumulate and a discharge spark can occur. The signs show an example of charge separation. [[K6 s. 339]]'
      : 'Humid air is more conductive. Charges separated by friction gradually dissipate. [[K6 s. 339]]',
  });

  VIZ.fk20_yogunluk = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Contact area and current density at constant current',
    x: { min: 1, max: 100, ad: 'Area / initial area', adimlar: [1, 20, 100] },
    y: { min: 0, max: 100, ad: 'J (mA/mm²)', adimlar: [5, 100] },
    param: [{ id: 'oran', ad: 'Contact area / initial area', min: 1, max: 100, adim: 1, deger: 20 }],
    egriler: [{ f: oran => 100 / oran, renk: 'clin' }],
    yatay: () => [{ y: 5, renk: 'warn', ad: 'Burn ≈ 5 mA/mm²' }],
    noktalar: ({ oran }) => [{ x: oran, y: 100 / oran }],
    okuma: ({ oran }) => `When the area is ${oran} times the initial area, the density for the same current is 100 / ${oran} = ${sayi(100 / oran)} mA·mm⁻². [[K6 s. 339–340]]`,
  });
  VIZ.fk20_diyatermi = (el) => SEKIL.cizim(el, {
    baslik: 'Unipolar and bipolar diathermy set-ups',
    giris: 'Click the unipolar components on the left and the bipolar components on the right to examine the differences. [[K6 s. 340–342]]',
    gorunumler: [{
      ad: 'Two systems', resim: '../img/fizik/20-diyatermi.webp', en: 1024, boy: 572,
      noktalar: [
        { x: 237, y: 171, ad: 'Unipolar pencil (active electrode)', metin: 'The pencil delivers RF current at 0.4–3 MHz (usually 1 MHz) to the patient’s tissue through a small contact area. The patient forms part of the circuit. [[K6 s. 340]]' },
        { x: 52, y: 283, ad: 'Blade tip of the active electrode', metin: 'The temperature of cells in contact with the small tip can exceed 1000 °C. Tissue water boils and vessels are cauterised. [[K6 s. 340]]' },
        { x: 265, y: 360, ad: 'Patient return plate (dispersive)', metin: 'Full contact with a large area of well-perfused tissue lowers the current density on return; bony prominences are avoided and the patient must not touch the metal table. [[K6 s. 341]]' },
        { x: 424, y: 249, ad: 'Return cable', metin: 'Carries the current from the patient back to the generator; serious burns can occur if the return plate does not adhere properly or the contact area becomes smaller. [[K6 s. 340–341]]' },
        { x: 879, y: 196, ad: 'Insulated bipolar handle', metin: 'Electrically separates the two limbs of the forceps; no separate return plate is needed. [[K6 s. 342]]' },
        { x: 733, y: 254, ad: 'The two limbs of the forceps', metin: 'The current path is limited to the short distance between the forceps tips; there is less pacemaker interference than with unipolar diathermy. [[K6 s. 342]]' },
        { x: 558, y: 377, ad: 'Bipolar forceps tips', metin: 'The tips allow microcoagulation and pinpoint coagulation at peripheral sites. Because its effect is more localised, bipolar diathermy may seem less powerful than unipolar diathermy. [[K6 s. 342]]' },
      ],
    }],
  });


  const kipler = {
    kesme: 'Continuous RF current gives a high current density and the cell contents boil.',
    kurut: 'Short bursts of sine waves at low power, with the current interrupted in between, dry the tissue slowly and without sparking.',
    fulgur: 'Short bursts of sine waves at higher power heat the tissue intermittently and dry it rapidly.',
    karma: 'Cutting and coagulation are combined. The trace is a schematic example of the two components.',
  };
  VIZ.fk20_dalga = el => SEKIL.grafik(el, {
    vb:[560,252], vbDar:[360,248], baslik:'Electrosurgical RF current',
    secenek:secim('Mode',[ ['kesme','Cut'],['kurut','Desiccation'],['fulgur','Fulguration'],['karma','Blend'] ]),
    x:{min:0,max:1,ad:'Time →',adimlar:[]},
    y:{min:-1.5,max:1.5,ad:'Relative current',adimlar:[0]},
    egriler:[],
    ek(S,{kip},X,Y) {
      const surekli = kip === 'kesme', genlik = kip === 'kurut' ? 0.48 : 0.94;
      const pts = [];
      let s = '';
      for (let i=0;i<4;i++) {
        const x=i/4, son=x+0.25;
        const tum = surekli || (kip === 'karma' && i%2 === 0);
        const bitis=tum ? son : x+0.125;
        s += `<rect x="${X(x)}" y="${Y(1.16)}" width="${X(bitis)-X(x)}" height="${Y(-1.16)-Y(1.16)}" fill="${S.renk('basic-soft')}"/>`;
        for (let j=0;j<=96;j++) {
          const u=x+j/384;
          pts.push([X(u),Y(u<=bitis ? genlik*Math.sin(24*Math.PI*u) : 0)]);
        }
      }
      return s + yol(S,`M${X(0)} ${Y(0)}H${X(1)}`,'muted','none',1)
        + S.cizgi(pts,{renk:'clin',w:2.3})
        + ad(S,X(0.5),Y(1.27),surekli ? 'Continuous sine wave' : kip === 'karma' ? 'Continuous and burst output' : 'Short bursts of sine waves','clin');
    },
    okuma:({kip}) => kipler[kip] + ' [[K6 s. 342–343]]',
  });
})();
