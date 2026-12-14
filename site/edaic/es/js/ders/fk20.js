(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sayi = n => n.toLocaleString('es-ES', { maximumFractionDigits: 3 });
  const boyut = { vb: [560, 224], vbDar: [320, 224] };

  function secim(ad, secenekler) {
    return { id: 'kip', ad, liste: secenekler.map(([d, ad]) => ({ d, ad })) };
  }

  const direncler = { ciplak: 1500, ayakkabi: 240000, yuksek: 10000 };
  const miliamper = (v, kip) => 1000 * v / direncler[kip];
  VIZ.fk20_akim = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Tensión y corriente de la descarga',
    secenek: secim('Trayecto de la corriente', [ ['ciplak', 'Descalzo'], ['ayakkabi', 'Con calzado'], ['yuksek', 'Resistencia alta (tabla)']]),
    param: [{ id: 'v', ad: 'Tensión de contacto', min: 0, max: 240, deger: 240, adim: 1, birim: 'V' }],
    x: { min: 0, max: 240, ad: 'Tensión (V)', adimlar: [0, 100, 240] },
    y: { min: 0, max: 160, ad: 'Corriente (mA)', adimlar: [0, 100, 160] },
    egriler: [{ f: (v, p) => miliamper(v, p.kip), renk: 'clin' }],
    noktalar: p => [{ x: p.v, y: miliamper(p.v, p.kip) }],
    okuma: p => `Con una tensión de ${p.v} V y una resistencia de ${sayi(direncler[p.kip])} Ω, I = V / R da ${sayi(miliamper(p.v, p.kip))} mA. [[K6 s. 329–331]]`,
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
    baslik: 'Separación entre la red y el circuito del paciente',
    secenek: secim('Alimentación', [ ['trafo','Transformador de aislamiento'], ['pil','Batería'] ]),
    ciz(S,t,{kip}) {
      const pil = kip === 'pil';
      // Alternatif akımın yönü iki devrede de periyodik olarak değişir.
      const faz = 2 + Math.sin(t*3);
      const sol = pil ? 77 : 187;
      let s = iz(S, [ [sol,64],[sol,43],[264,43],[264,129],[286,129] ], pil ? t : faz, 'clin')
        + iz(S, [ [294,137],[294,171],[sol,171],[sol,152] ], pil ? t : faz,'clin')
        + ampul(S,294,111,true) + ad(S,285,201,'Circuito del paciente','clin');
      if (pil) return s + yol(S,'M77 64v37m-19 0h38m-30 10h22m-11 0v41','basic','none',3)
        + ad(S,76,201,'Batería','basic') + S.t(102,99,'+', {renk:'basic'});
      return s + iz(S, [ [147,64],[147,43],[47,43],[47,87] ],faz,'basic')
        + iz(S, [ [47,128],[47,171],[147,171],[147,152] ],faz,'basic')
        + S.daire(47,108,20,{renk:'basic',dolgu:'basic-soft'})
        + yol(S,'M33 108q7 -17 14 0t14 0','basic')
        + sargi(S,147,8,1,'basic') + sargi(S,187,4,-1,'clin')
        + yol(S,'M165 59v98m5 -98v98','muted','none',2.5)
        + ad(S,67,201,'Red','basic') + ad(S,165,23,'Devanados separados');
    },
    metin: ({kip}) => kip === 'pil' ? 'La batería alimenta el circuito del paciente con baja tensión. Requiere recarga o sustitución periódicas. [[K6 s. 330]]'
      : 'El primario y el secundario son circuitos separados. El transformador reductor aporta al lado del paciente una tensión más baja. [[K6 s. 330]]',
  });

  // Lamba gövdesine dokunan el ve yatağa dayanan önkol, şematik yan görünüm.
  function kol(S) {
    return yol(S,'M151 100q-6 -2 -5 -7t8 -5l32 11 -9 -12q-3 -6 2 -8t9 3l18 20q10 6 16 15l51 19 -9 23 -62 -20q-10 -4 -16 -15l-25 -8q-6 -2 -4 -8l-6 -2Z','muted','clin-soft')
      + yol(S,'M155 101l22 8m-17 -1l14 5m12 -14l10 8','muted','none',1.2);
  }

  VIZ.fk20_toprak = el => sahne(el, {
    baslik:'Avería en la carcasa de la lámpara y fuga de CA en un cable aislado',
    secenek:secim('Conexión',[ ['saglam','Carcasa a tierra'], ['kopuk','Carcasa sin tierra'], ['ac','Fuga capacitiva'] ]),
    ciz(S,t,{kip}) {
      const ac = kip === 'ac', saglam = kip === 'saglam';
      const faz = 2 + Math.sin(3*t);
      const hasta = [ [146,93],[183,105],[207,125],[257,149],[255,162],[304,162],[304,184] ];
      let s = yol(S,'M234 157h87a5 5 0 0 1 0 10h-87a5 5 0 0 1 0 -10Zm67 10h6v18h-6Z','muted','line')
        + zemin(S,304,195) + kol(S) + ad(S,291,121,'Cama');
      if (ac) {
        // İletken kesiti: metal çekirdek bütünüyle yalıtkan bir kılıf içinde.
        s += yol(S,'M22 73l126 12q7 1 6 8t-7 8L21 89q-9 -1 -7 -9t8 -7Z','basic','basic-soft')
          + yol(S,'M18 80l128 13','basic','none',3)
          + yol(S,'M91 59l14 8 4 15','muted','none',1)
          + ad(S,75,52,'Funda aislante')
          + yol(S,'M127 94l11 1m-12 5l11 1','accent','none',2)
          + iz(S,hasta,faz,'accent',4);
      } else {
        // Kol ve metal başlık kesiti; fazın açık ucu başlığın iç duvarına değiyor.
        s += yol(S,'M28 161q0 -9 9 -10l26 -3V77q0 -7 5 -10l35 -22 6 9 -35 25v69l17 4q7 2 7 9Z','muted','line')
          + ampul(S,121,91,true)
          + yol(S,'M101 54q15 -9 29 7l19 30q-24 12 -53 6l3 -32Z','basic','basic-soft')
          + yol(S,'M100 95q25 3 45 -6','basic','none',1)
          + ad(S,98,24,'Carcasa de lámpara');
        const besleme = [ [15,137],[67,137],[67,77],[102,54],[116,57] ];
        const govde = saglam ? [ [116,57],[104,51],[70,74],[70,145],[40,145],[40,184] ]
          : [ [116,57],[130,64],[146,90],[146,93],...hasta.slice(1) ];
        s += iz(S,besleme,faz,'warn',3) + iz(S,govde,faz,saglam ? 'ok' : 'warn',7)
          + yol(S,'M113 58l5 -7 -1 6 5 -2 -7 9','crit','warn-soft',1.5)
          + zemin(S,40,195);
        if (!saglam) s += yol(S,'M70 145H51l-4 -5m-7 16v28','muted');
        s += ad(S,23,122,'Fase','warn') + ad(S,209,44,'Punto de avería','crit')
          + yol(S,'M172 49l-25 1 -23 6','muted','none',1);
      }
      return s + ad(S,180,219,ac ? 'Fuga capacitiva a través del aislamiento' : saglam ? 'Corriente de defecto → conductor de protección' : 'Corriente de defecto → mano → cama',saglam ? 'ok' : 'accent');
    },
    metin:({kip}) => ({
      saglam:'La corriente de defecto, que parte del punto en que la fase toca la carcasa, retorna a tierra por el conductor de protección de baja resistencia. [[K6 s. 332–333]]',
      kopuk:'Si se rompe el conductor de protección, el paciente que toca la carcasa de la lámpara y la cama con toma de tierra pasa a formar parte del circuito de retorno. [[K6 s. 332–333]]',
      ac:'Entre el hilo metálico y el dedo queda la funda aislante. La tensión alterna puede generar a través de esta conexión capacitiva una pequeña corriente de fuga. [[K6 s. 334–335]]',
    })[kip],
  });

  VIZ.fk20_rcd = el => sahne(el, {
    baslik:'Fusión del fusible y apertura de los contactos del interruptor diferencial', sure:5, dongu:false,
    secenek:secim('Situación',[ ['normal','Funcionamiento normal'],['sigorta','Tierra intacta'],['rcd','Tierra cortada'] ]),
    ciz(S,t,{kip}) {
      const ariza = kip !== 'normal', sigorta = kip === 'sigorta', kesildi = ariza && t >= 2;
      const tel = (pts, renk, n) => kesildi ? S.cizgi(pts,{renk:'muted'}) : iz(S,pts,t,renk,n);
      let s = ad(S,118,24,sigorta ? 'Hilo fusible' : 'Contactos del ID')
        + ad(S,299,24,'Lámpara') + ampul(S,301,101,!kesildi)
        + tel([ [25,60],[85,60] ],'clin',4)
        + tel([ [146,60],[334,60],[334,119],[309,119] ],'clin',5)
        + tel([ [301,127],[301,146],[146,146] ],'basic',4)
        + tel([ [85,146],[25,146] ],'basic',3)
        + S.t(21,49,'Fase',{c:'k'}) + S.t(21,169,'Neutro',{c:'k'});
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
          + ad(S,202,181,sigorta ? 'Cable de tierra' : 'Vía del paciente','warn');
      }
      return s + ad(S,155,216,kesildi ? (sigorta ? 'Fusible fundido' : 'Contactos abiertos') : ariza ? 'Corriente de defecto' : 'I de fase = I de neutro',kesildi ? 'warn' : 'basic');
    },
    metin: ({kip},t) => kip === 'normal' ? 'En el funcionamiento normal, la corriente que entra por la fase retorna por el neutro. [[K6 s. 336]]'
      : kip === 'sigorta' ? (t >= 2 ? 'Cuando el hilo se funde, se abre la vía de la fase y se corta la corriente.' : 'El contacto de la fase con una carcasa con toma de tierra produce una gran corriente de defecto y el hilo del fusible se calienta.') + ' [[K6 s. 335]]'
      : (t >= 2 ? 'El interruptor diferencial detecta la diferencia entre las corrientes de fase y de neutro y corta la alimentación.' : 'Con el conductor de tierra interrumpido, la fuga que retorna por el paciente reduce la corriente que vuelve por el neutro.') + ' [[K6 s. 335–336]]',
  });

  VIZ.fk20_sinif = el => {
    const resim = { resim:'../img/fizik/20-mikrosok.webp', en:1024, boy:683 };
    const cikis = { x:994, y:510, ad:'Dedo índice izquierdo', metin:'En ambos ejemplos el punto de salida de la corriente es el dedo índice izquierdo. [[K6 s. 337]]' };
    const temizle = SEKIL.cizim(el, {
      baslik:'Puntos de entrada y de salida en el microshock',
      giris:'La línea discontinua muestra el posible trayecto de la corriente. Seleccione los puntos de entrada y de salida. [[K6 s. 337]]',
      gorunumler:[
        { ...resim, ad:'Catéter central', noktalar:[
          { x:151,y:152,ad:'Conexión del catéter',metin:'La corriente que entra por el catéter puede salvar la alta resistencia de la piel y acercarse al corazón. [[K6 s. 337]]' },
          { x:365,y:345,ad:'Corazón',metin:'Una corriente pequeña, como 50 μA, que llegue directamente al corazón puede provocar fibrilación ventricular. [[K6 s. 337]]' },
          cikis,
        ] },
        { ...resim, ad:'Tocar con el dedo', kirp:[754,360,270,270], noktalar:[
          { x:944,y:439,ad:'Pulgar izquierdo',metin:'La corriente que entra por el pulgar y sale por el dedo índice de la misma mano sigue un trayecto local en la mano. [[K6 s. 337]]' },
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
    baslik:'Fricción, separación de cargas y disipación de la carga', sure:8,
    secenek:secim('Hava',[ ['kuru','Seco'], ['nemli','Húmedo'] ]),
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
      const evre = temas ? 'Fricción y transferencia de electrones'
        : yukselme < 1 ? 'Separación de las superficies'
        : nemli ? 'Disipación de las cargas superficiales' : 'Las cargas opuestas permanecen en las superficies';
      return s + ad(S,284,58,'Suela') + yol(S,`M275 64L237 ${123+dy}`,'muted','none',1)
        + ad(S,289,197,'Alfombra de nailon','basic') + ad(S,157,217,evre,nemli ? 'basic' : 'clin');
    },
    metin:({kip}) => kip === 'kuru' ? 'Por fricción, los electrones pasan de una superficie a otra. En aire seco pueden acumularse cargas opuestas y producirse una chispa de descarga. Los signos muestran un ejemplo de separación de cargas. [[K6 s. 339]]'
      : 'El aire húmedo es más conductor. Las cargas separadas por la fricción se van disipando. [[K6 s. 339]]',
  });

  VIZ.fk20_yogunluk = el => SEKIL.grafik(el, {
    ...boyut, baslik: 'Área y densidad con corriente constante',
    x: { min: 1, max: 100, ad: 'Área / área inicial', adimlar: [1, 20, 100] },
    y: { min: 0, max: 100, ad: 'J (mA/mm²)', adimlar: [5, 100] },
    param: [{ id: 'oran', ad: 'Área de contacto / área inicial', min: 1, max: 100, adim: 1, deger: 20 }],
    egriler: [{ f: oran => 100 / oran, renk: 'clin' }],
    yatay: () => [{ y: 5, renk: 'warn', ad: 'Quemadura ≈ 5 mA/mm²' }],
    noktalar: ({ oran }) => [{ x: oran, y: 100 / oran }],
    okuma: ({ oran }) => `Cuando el área es ${oran} veces la inicial, la densidad para la misma corriente es 100 / ${oran} = ${sayi(100 / oran)} mA·mm⁻². [[K6 s. 339–340]]`,
  });
  VIZ.fk20_diyatermi = (el) => SEKIL.cizim(el, {
    baslik: 'Montajes de diatermia monopolar y bipolar',
    giris: 'Haga clic en los componentes monopolares (izquierda) y bipolares (derecha) para ver las diferencias. [[K6 s. 340–342]]',
    gorunumler: [{
      ad: 'Dos sistemas', resim: '../img/fizik/20-diyatermi.webp', en: 1024, boy: 572,
      noktalar: [
        { x: 237, y: 171, ad: 'Lápiz monopolar (electrodo activo)', metin: 'La corriente de RF de 0,4–3 MHz (habitualmente 1 MHz) llega al tejido del paciente por una superficie pequeña; el paciente forma parte del circuito. [[K6 s. 340]]' },
        { x: 52, y: 283, ad: 'Punta de la hoja del electrodo activo', metin: 'Las células en contacto con la punta pequeña pueden superar los 1000 °C, el agua tisular hierve y los vasos se cauterizan. [[K6 s. 340]]' },
        { x: 265, y: 360, ad: 'Placa de retorno del paciente (dispersiva)', metin: 'Al quedar en contacto pleno con una superficie amplia de tejido bien vascularizado, reduce la densidad de corriente en el retorno; se evitan las prominencias óseas y el paciente no debe tocar la mesa metálica. [[K6 s. 341]]' },
        { x: 424, y: 249, ad: 'Cable de retorno', metin: 'Devuelve la corriente del paciente al generador; si la placa de retorno no se adhiere bien o su área de contacto disminuye, pueden producirse quemaduras graves. [[K6 s. 340–341]]' },
        { x: 879, y: 196, ad: 'Mango bipolar aislado', metin: 'Separa eléctricamente las dos ramas de las pinzas; no hace falta una placa de retorno independiente. [[K6 s. 342]]' },
        { x: 733, y: 254, ad: 'Ramas de la pinza', metin: 'El trayecto de la corriente se limita a la corta distancia entre las puntas de las pinzas; la interferencia con el marcapasos es menor que con la monopolar. [[K6 s. 342]]' },
        { x: 558, y: 377, ad: 'Puntas de las pinzas bipolares', metin: 'Las puntas permiten la microcoagulación y la coagulación puntual en zonas periféricas. Por su efecto más localizado, la diatermia bipolar puede parecer menos potente que la monopolar. [[K6 s. 342]]' },
      ],
    }],
  });


  const kipler = {
    kesme: 'La corriente de RF continua proporciona una densidad de corriente alta y el contenido celular hierve.',
    kurut: 'Con baja potencia, las ráfagas cortas de ondas sinusoidales, con la corriente interrumpida entre ellas, desecan el tejido lentamente y sin chispas.',
    fulgur: 'Con mayor potencia, las ráfagas cortas de ondas sinusoidales calientan el tejido de forma intermitente y lo desecan con rapidez.',
    karma: 'Se combinan el corte y la coagulación. El trazado es un ejemplo esquemático de los dos componentes.',
  };
  VIZ.fk20_dalga = el => SEKIL.grafik(el, {
    vb:[560,252], vbDar:[360,248], baslik:'Corriente de RF electroquirúrgica',
    secenek:secim('Modo',[ ['kesme','Corte'],['kurut','Desecación'],['fulgur','Fulguración'],['karma','Mezcla'] ]),
    x:{min:0,max:1,ad:'Tiempo →',adimlar:[]},
    y:{min:-1.5,max:1.5,ad:'Corriente relativa',adimlar:[0]},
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
        + ad(S,X(0.5),Y(1.27),surekli ? 'Senoide continua' : kip === 'karma' ? 'Salida continua y en ráfagas' : 'Ráfagas senoidales breves','clin');
    },
    okuma:({kip}) => kipler[kip] + ' [[K6 s. 342–343]]',
  });
})();
