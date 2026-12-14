(() => {
  'use strict';
  const VIZ = window.VIZ;
  const olcek = { vb: [380, 260], vbDar: [380, 260] };
  const merkez = { a: 'middle' };
  const sayi = (x, basamak = 1) => x.toLocaleString('es-ES', { maximumFractionDigits: basamak });
  const secim = (ad, liste) => ({ id: 'durum', ad, liste: liste.map(([d, ad]) => ({ d, ad })) });
  const yol = (d, dolgu = 'none', kenar = 'muted', w = 2) =>
    `<path d="${d}" fill="${SEKIL.renk(dolgu)}" stroke="${SEKIL.renk(kenar)}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const tup = (d, renk, w) => yol(d, 'none', 'muted', w + 4) + yol(d, 'none', renk, w);
  const elips = (x, y, rx, ry, renk) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${SEKIL.renk(renk)}" stroke="${SEKIL.renk('muted')}"/>`;

  VIZ.fk06a_referans = el => SEKIL.grafik(el, {
    baslik: 'Presión absoluta y presión manométrica referida a la atmósfera', vb: [460, 300], vbDar: [380, 300],
    x: { min: 0, max: 880, ad: 'Presión absoluta (mmHg)', adimlar: [0, 760, 880] },
    y: { min: -760, max: 120, ad: 'Presión manométrica (mmHg)', adimlar: [-760, 0, 120] },
    param: [{ id: 'p', ad: 'Presión absoluta', min: 0, max: 880, adim: 1, deger: 880, birim: 'mmHg' }],
    egriler: [{ f: x => x - 760, renk: 'basic' }],
    yatay: () => [{ y: 0, renk: 'clin' }],
    noktalar: p => [{ x: p.p, y: p.p - 760 }],
    ek: (S, p, X, Y) => S.t(X(760)-8, Y(0)-8, 'Atmósfera', { a: 'end', renk: 'clin' }),
    okuma: p => `Presión manométrica = ${p.p} − 760 = <b>${p.p - 760} mmHg</b>. [[K6 s. 97–98]]`,
  });

  const suBasinc = { id: 'p', ad: 'Presión manométrica del gas de muestra', min: 0, max: 0.4, adim: 0.01, deger: 0.4, birim: 'kPa' };
  const suOkuma = p => `Con una diferencia de presión de ${sayi(p.p, 2)} kPa, la diferencia vertical entre las superficies de agua es de <b>${sayi(p.p * 10.2, 2)} cm</b>. [[K6 s. 98–100]]`;
  VIZ.fk06a_manometre = el => SEKIL.sahne(el, { ...olcek, baslik: 'Diferencia vertical en un manómetro de agua',
    param: [suBasinc], ciz: (S,t,p) => manometre(S,p), metin: suOkuma });

  function manometre(S, p) {
    const h = 20 * p.p * 10.2, sol = 120 + h / 2, sag = 120 - h / 2;
    const u = (a,b) => `M100 ${a} V174 A68 68 0 0 0 236 174 V${b}`;
    let cetvel = '';
    for (let y = 60; y <= 170; y += 5) cetvel += yol(`M155 ${y} h${y % 20 === 0 ? 13 : 6}`, 'none', 'muted', 1);
    // Cetvelin sıfırı, iki kolda basınçların eşit olduğu başlangıç düzeyidir.
    for (const cm of [-2, 0, 2]) {
      cetvel += S.t(148,124-20*cm,cm>0?'+'+cm:String(cm),{a:'end',c:'k m'});
    }
    cetvel += S.t(147,50,'cm',{a:'end',c:'k m'});
    return tup(u(45,45),'basic-soft',23) + yol(u(sol,sag),'none','basic',19)
      + [ [100,sol],[236,sag] ].map(([x,y]) =>
        `<path d="M${x-9.5} ${y-2} Q${x} ${y+2} ${x+9.5} ${y-2}" fill="none" stroke="${S.renk('basic')}" stroke-width="2"/>`).join('')
      + elips(236,45,13,3,'paper') + yol('M66 45 H100 V54','none','muted',11)
      + cetvel + yol(`M112 ${sol}H192 M192 ${sag}H224 M185 ${sag}V${sol}`,'none','clin')
      + S.t(95,26,'Gas de muestra',merkez) + S.t(239,26,'Atmósfera',merkez)
      + S.t(264,123,sayi(p.p*10.2,2)+' cm',{ c:'b', renk:'clin' })
      + S.t(264,145,'Desnivel',{c:'k m'})
      + (h > 15 ? S.ok([ [185,sag],[185,sol] ],{ renk:'clin',cift:true,w:1.4 }) : '');
  }


  VIZ.fk06a_barometre = el => SEKIL.sahne(el, {
    ...olcek, baslik: 'Barómetros de agua y de mercurio en una escala común',
    secenek: secim('Líquido del barómetro', [ ['su','Agua'], ['civa','Mercurio'] ]),
    ciz: (S,t,p) => {
      const su = p.durum === 'su', ust = 193 - 146 * (su ? 1 : .76/10.3), renk = su ? 'basic' : 'muted';
      return yol('M61 173 L65 222 Q65 232 79 233 H181 Q193 232 194 222 L199 173','paper')
        + yol('M65 193 H195 L191 222 Q190 229 179 229 H81 Q70 229 69 222Z',renk,renk)
        + yol('M119 214 V30 Q119 15 131 15 Q143 15 143 30 V214','basic-soft')
        + yol(`M122 215 V${ust} Q131 ${ust+3} 140 ${ust} V215Z`,renk,renk)
        + yol(`M150 ${ust} H221 M199 193 H221 M215 ${ust}V193`,'none','clin')
        + S.t(231,(193+ust)/2+5,su?'10,3 m':'760 mm',{c:'b',renk:'clin'})
        + yol('M140 30H167') + S.t(172,35,'Vacío')
        + S.ok([ [85,152],[85,185] ],{renk:'accent'}) + S.t(78,143,'Atmósfera',merkez);
    },
    metin: p => `Una atmósfera que actúa sobre el depósito abierto queda equilibrada por ${p.durum === 'su' ? '10,3 m su' : '760 mm de mercurio'}. [[K6 s. 102–103]]`,
  });
  function cihaz(dosya, baslik, boy, giris, noktalar) {
    const tam = { ad: 'Dispositivo completo', en: 1024, boy, resim: '../img/fizik/06a-' + dosya + '.webp',
      noktalar: noktalar.map(([x, y, ad, metin]) => ({ x, y, ad, metin })) };
    const detay = {
      bourdon: { ad: 'Transmisión del movimiento', kirp: [410, 290, 425, 320], sec: [2, 3, 5, 6] },
      apl: { ad: 'Asiento del diafragma', kirp: [215, 370, 670, 335], sec: [1, 2, 4] },
      regulator: { ad: 'Pistón y asiento', kirp: [300, 630, 425, 350], sec: [1, 2] },
    }[dosya];
    const yakin = { ...tam, ...detay, noktalar: detay.sec.map(i => tam.noktalar[i]) };
    return { baslik, giris, gorunumler: [yakin, tam] };
  }
  VIZ.fk06a_bourdon = el => SEKIL.cizim(el, cihaz('bourdon', 'Estructura interna del manómetro de Bourdon', 1024,
    'Siga, desde el extremo cerrado del tubo en C, cómo llega el movimiento hasta la aguja. [[K6 s. 101–102]]', [
      [496, 846, 'Entrada de presión', 'La presión del gas medido actúa en el interior del tubo. [[K6 s. 101]]'],
      [249, 400, 'Tubo flexible en C', 'El tubo hueco, que se comporta como un muelle, responde a la diferencia entre la presión interna y la externa. [[K6 s. 101]]'],
      [752, 357, 'Extremo cerrado', 'Al aumentar la presión interna, el extremo cerrado del tubo se desplaza hacia fuera. [[K6 s. 101]]'],
      [700, 495, 'Brazo de enlace', 'La expansión y la contracción del tubo se transmiten a la aguja. [[K6 s. 101–102]]'],
      [588, 359, 'Aguja', 'La aguja indica la presión manométrica en una esfera calibrada. [[K6 s. 101–102]]'],
      [615, 520, 'Sector dentado', 'El movimiento procedente del extremo cerrado se transmite mecánicamente a la aguja. [[K6 s. 101–102]]'],
      [481, 473, 'Eje de la aguja', 'La aguja, situada en el mismo eje que el piñón, gira sobre la esfera. [[K6 s. 101–102]]'],
    ]));
  VIZ.fk06a_apl = el => {
    el.innerHTML = '<div class="seg" role="group" aria-label="Vista de la válvula APL"><button type="button" aria-pressed="true">Funcionamiento de la válvula</button><button type="button" aria-pressed="false">Corte del dispositivo</button></div><div></div>';
    const [menu, alan] = el.children;
    let kapat;
    function goster(resim) {
      if (kapat) kapat();
      const hedef=document.createElement('div');
      alan.replaceChildren(hedef);
      [...menu.children].forEach((b,i)=>b.setAttribute('aria-pressed', (i===1)===resim));
      kapat=resim ? aplResmi(hedef) : SEKIL.sahne(hedef,{
        ...olcek, hareket:true, baslik:'Apertura de la vía de salida en la válvula APL',
        secenek:secim('Presión del circuito',[ ['ust','Por encima del umbral'],['alt','Por debajo del umbral'] ]),
        ciz:(S,t,p)=>{
          const acik=p.durum==='ust', y=acik?133:154;
          const yay=Array.from({length:15},(_,i)=>[i===0||i===14?170:i%2?152:188,72+i*(y-74)/14]);
          return yol('M116 158 V94 Q116 77 132 74 V55 Q132 48 140 48 H201 Q209 48 209 55 V74 Q225 77 225 94 V139 H270 V158 H225 V176 Q225 187 215 187 H190 V222 H150 V187 H128 Q116 186 116 175Z','chip')
            + yol('M123 155 V98 Q123 85 138 83 V64 H202 V83 Q218 85 218 98 V145 H270 V153 H217 V177 H190 V154 H150 V177 H123Z','paper')
            + yol('M154 221 V156 H186 V221','basic-soft')
            + yol('M163 74 V37 H177 V74Z','muted')
            + yol('M148 28 Q170 22 192 28 V40 H148Z','muted')
            + Array.from({length:5},(_,i)=>yol(`M162 ${44+i*5} l16 -4`,'none','paper',1)).join('')
            + S.cizgi(yay,{w:4,renk:'muted'})
            + yol(`M133 ${y-2} Q170 ${y-8} 207 ${y-2} V${y+2} H133Z`,'muted','ink')
            + (acik? S.akis([ [170,216],[170,150],[195,145],[215,148],[266,148] ],t,{renk:'basic',n:7,r:3,hiz:.24}):'')
            + S.t(40,41,'Tornillo de ajuste') + yol('M117 36 H144')
            + S.t(45,108,'Muelle') + yol('M77 104 H148')
            + S.t(28,159,'Diafragma') + yol(`M100 155 L130 ${y}`)
            + S.t(270,130,'Salida',merkez) + S.t(172,246,'Circuito',merkez);
        },
        metin:p=>p.durum==='ust'?'La presión del circuito eleva el diafragma contra la fuerza del muelle. El gas atraviesa el asiento abierto y llega a la salida lateral. [[K6 s. 105–106]]':'El muelle mantiene el diafragma en el asiento de entrada. Cuando la presión queda por debajo del umbral, la vía de salida está cerrada. [[K6 s. 105–106]]',
      });
    }
    menu.onclick=e=>{if(e.target.tagName==='BUTTON') goster(e.target===menu.lastElementChild);};
    goster(false);
    return ()=>kapat();
  };
  const aplResmi = el => SEKIL.cizim(el, cihaz('apl', 'Posición cerrada de la válvula APL', 1024,
    'Localice el tornillo de ajuste, el muelle y el diafragma, y sus posiciones relativas. [[K6 s. 105–106]]', [
      [481, 188, 'Tornillo de ajuste', 'Al girar el tornillo cambia la posición del muelle y del diafragma. [[K6 s. 105]]'],
      [457, 459, 'Muelle', 'La fuerza que ejerce el muelle es proporcional a su compresión. [[K6 s. 106]]'],
      [305, 560, 'Diafragma', 'La presión eleva el diafragma y, cuando la elevación es suficiente, se abre la vía de salida del gas. [[K6 s. 105]]'],
      [481, 767, 'Entrada de gas', 'La presión del gas ejerce sobre el diafragma una fuerza de sentido contrario a la del muelle. [[K6 s. 105–106]]'],
      [864, 611, 'Escape de gas', 'Cuando la válvula se abre, el gas escapa al ambiente. [[K6 s. 105]]'],
    ]));
  VIZ.fk06a_regulator = el => SEKIL.cizim(el, cihaz('regulator', 'Corte de la válvula reductora de presión', 1088,
    'Localice la estrecha abertura que atraviesa el gas al pasar de la entrada de suministro a la cámara de salida. [[K6 s. 107]]', [
      [115, 940, 'Entrada de suministro', 'Cuando la presión de la cámara está por debajo del ajuste, el gas procedente del suministro entra en la cámara. [[K6 s. 107]]'],
      [510, 858, 'Pistón', 'El pistón, que sube junto con el diafragma, estrecha la abertura de entrada. [[K6 s. 107]]'],
      [525, 800, 'Abertura de entrada', 'La abertura estrechada restringe el flujo y produce una caída de presión notable. [[K6 s. 107]]'],
      [335, 626, 'Cámara de salida', 'El gas se suministra al extremo del paciente desde la cámara situada bajo el diafragma. [[K6 s. 107]]'],
      [270, 487, 'Diafragma', 'Cuando la presión de la cámara aumenta, el gas empuja el diafragma hacia arriba. [[K6 s. 107]]'],
      [495, 331, 'Muelle', 'El diafragma está unido al muelle por arriba y al pistón por abajo. [[K6 s. 107]]'],
      [922, 635, 'Lado del paciente', 'La posición del pistón cambia al variar la presión en el extremo del paciente. [[K6 s. 107]]'],
    ]));

  VIZ.fk06a_alan = el => SEKIL.grafik(el, {
    baslik: 'Presión de apertura según la relación de áreas del diafragma', vb: [410, 282], vbDar: [360, 280],
    x: { min: 1, max: 2, ad: 'Relación de áreas (nueva / antigua)', adimlar: [1, 2] },
    y: { min: 0, max: 10, ad: 'Presión (cmH₂O)', adimlar: [0, 5, 10] },
    param: [{ id: 'oran', ad: 'Área nueva / área antigua', min: 1, max: 2, adim: 0.01, deger: 2 }],
    egriler: [{ ad: 'Presión de apertura', adYer: 0.55, renk: 'basic', f: x => 10 / x }],
    noktalar: p => [{ x: p.oran, y: 10 / p.oran, ad: '' }],
    okuma: p => `Con la fuerza de apertura constante, si el área se multiplica por ${sayi(p.oran, 2)}, la presión pasa a ser 10 / ${sayi(p.oran, 2)} ≈ <b>${sayi(10 / p.oran, 2)} cmH₂O</b>. [[K6 s. 108–109]]`,
  });

  VIZ.fk06a_piston = el => SEKIL.sahne(el, {
    ...olcek, baslik: 'Camino del gas y asiento de entrada en el regulador', hareket: true,
    secenek: secim('Presión de salida', [ ['dusuk','Por debajo del ajuste'], ['ayar','Ajuste alcanzado'] ]),
    ciz: (S,t,p) => {
      const acik = p.durum === 'dusuk', y = acik ? 103 : 85, uc = y+80;
      const tel = Array.from({ length: 15 }, (_,i) => [i===0||i===14?178:i%2?160:196,34+i*(y-36)/14]);
      return yol('M95 99 Q94 83 110 74 L127 64 V40 Q127 22 144 22 H210 Q228 22 228 40 V64 L246 74 Q262 80 262 99 V118 H320 V140 H262 V162 L247 178 V212 Q247 224 234 224 H107 Q94 224 94 211 H41 V190 H94Z','chip')
        + yol('M100 98 H256 V122 H319 V136 H255 V152 Q255 161 239 166 H188 V175 H168 V166 H116 Q100 162 100 151Z','basic-soft','muted')
        + yol('M42 194 H100 V178 H168 L172 167 H185 L190 178 H241 V211 Q241 218 232 218 H109 Q100 218 100 207 H42Z','clin-soft','muted')
        + S.cizgi(tel,{renk:'muted',w:4})
        + yol(`M100 98 Q126 106 150 ${y} Q178 ${y-4} 206 ${y} Q233 106 256 98`,'none','ink',5)
        + yol(`M178 ${y} V${uc}`,'none','muted',5)
        + yol(`M178 ${uc} l-12 15 h24Z`,'muted','ink')
        + (acik ? S.akis([ [50,200],[142,200],[161,190],[168,176],[173,169],[174,152],[200,132],[307,130] ],t,{renk:'basic',n:8,hiz:.20}) : '')
        + S.t(40,244,'Suministro') + S.t(318,109,'Salida',merkez)
        + S.t(276,193,'Pistón') + yol(`M270 189 H256 L192 ${uc+9}`);
    },
    metin: p => p.durum === 'dusuk' ? 'Cuando la presión de salida desciende, el pistón baja y el gas fluye hacia la cámara por la entrada ensanchada. [[K6 s. 107]]' : 'Cuando la presión de salida eleva el diafragma, el pistón unido a él se acerca al asiento y restringe el suministro de gas. [[K6 s. 107]]',
  });

  VIZ.fk06a_sifon = el => SEKIL.sahne(el, {
    ...olcek, baslik: 'Movimiento del líquido en la cima del sifón y en las dos ramas', hareket:true,
    secenek: secim('Nivel de los recipientes',[ ['fark','Derecho más bajo'],['denge','Niveles iguales'] ]),
    ciz: (S,t,p) => {
      const akar = p.durum === 'fark', sag = akar ? 166 : 109;
      function kap(x,y) {
        return `<g transform="translate(${x} ${y})">`
          + yol('M-48 -20 L-45 52 Q-45 63 -32 64 H32 Q45 63 45 52 L49 -20','basic-soft')
          + elips(0,-20,49,6,'paper')
          + yol('M-45 0 Q0 9 45 0 L42 52 Q42 60 32 61 H-32 Q-41 60 -42 52Z','basic-soft','basic')
          + elips(0,0,45,4,'basic-soft') + '</g>';
      }
      const d = `M88 140 V84 C88 14 281 14 281 84 V${sag+32}`;
      let iz = '';
      if (akar) {
        const noktalar = [ [88,140],[88,84] ];
        for(let i=1;i<=32;i++) {
          const u=i/32; noktalar.push([88+193*u*u*(3-2*u),84-210*u*(1-u)]);
        }
        noktalar.push([281,sag+32]);
        iz = S.akis(noktalar,t,{renk:'basic',n:10,hiz:.14});
      }
      return kap(83,109)+kap(287,sag)+tup(d,'basic-soft',10)+iz
        + yol(`M135 109H189 M189 ${sag}H236 M182 109V${sag}`,'none','clin',1.5)
        + S.t(190,252,akar?'Flujo por desnivel':'Niveles en equilibrio',merkez);
    },
    metin: p => p.durum==='fark' ? 'Mientras el líquido de la rama larga desciende, el de la rama corta supera la cima. [[K6 s. 110]]' : 'Cuando las superficies están en equilibrio al mismo nivel, no hay flujo entre los recipientes. [[K6 s. 110]]',
  });

  VIZ.fk06a_infuzyon = el => SEKIL.sahne(el, {
    ...olcek, baslik:'Infusión a una vena desde un frasco de vidrio con entrada de aire', hareket:true,
    secenek: secim('Estado del frasco',[ ['acik','Ventilado y lleno'],['kapali','Entrada de aire cerrada'],['bos','Ventilado y vacío'] ]),
    ciz: (S,t,p) => {
      const bos=p.durum==='bos', akar=p.durum!=='kapali';
      const hat='M114 184 V201 Q114 223 135 223 H222';
      return yol('M77 26 Q77 18 89 18 H138 Q151 18 151 31 V93 Q151 105 136 113 L126 118 V133 H101 V118 L88 111 Q77 106 77 92Z','paper')
        + (bos?'':yol('M81 60 Q115 65 147 60 V92 Q147 103 133 110 L123 115 V130 H104 V115 L90 107 Q81 102 81 91Z','basic-soft','basic'))
        + yol('M101 126 H127 V136 H101Z','muted')
        + tup('M114 136 V151','basic-soft',5)
        + yol('M103 149 Q114 146 125 149 L123 177 Q123 185 114 187 Q105 185 105 177Z','paper')
        + (!bos ? yol('M106 174 Q114 176 122 174 V179 L114 185 L107 180Z','basic-soft','basic',1) : '')
        + (akar&&!bos ? S.daire(114,152+19*((t*.9)%1),2,{dolgu:'basic',renk:'basic'}) : '')
        + tup(hat,bos?'paper':'basic-soft',5)
        + tup('M62 143 H91 Q105 143 106 132 L108 106','paper',4)
        + (akar ? S.ok([ [44,143],[60,143] ],{renk:'clin'}) : yol('M60 136 V150','none','crit',4))
        + (akar&&!bos ? [0,.5].map(i=>S.daire(108+2*Math.sin(t*3+i),104-39*((t*.5+i)%1),2.7,{renk:'clin',dolgu:'paper'})).join(''):'')
        + yol('M241 198 Q271 191 288 185 T359 171 L362 210 Q317 209 294 220 T241 232Z','clin-soft','muted')
        + yol('M244 216 Q272 217 294 204 T359 191','none','clin',6)
        + tup('M222 222 L274 212','basic-soft',4)
        + (akar ? S.akis([ [135,223],[218,223],[273,212] ],t,{n:4,hiz:.27,renk:bos?'clin':'basic'}) : '')
        + S.t(16,167,'Entrada de aire') + S.t(166,47,bos?'Frasco vacío':'Frasco de vidrio')
        + S.t(166,165,'Cámara de goteo') + yol('M129 161 H160')
        + S.t(286,248,'Vena periférica',merkez);
    },
    metin: p => ({kapali:'En el frasco rígido se desarrolla presión negativa. Cuando la presión del frasco se iguala a la presión venosa, se detiene el flujo del fármaco. [[K6 s. 110]]',
      acik:'El aire ocupa el lugar del líquido que sale y el frasco permanece a presión atmosférica. [[K6 s. 110]]',
      bos:'Al vaciarse el frasco, el aire puede avanzar por la entrada de aire abierta y pasar al equipo de infusión y a la vena. [[K6 s. 110–111]]'})[p.durum],
  });
  // Yedek çizim de sahnenin kendi denetiminden beslenir.
  function yedekCiz(kutu, ciz, oku) {
    const el = kutu.closest('.sk-uc');
    function guncelle() {
      kutu.innerHTML = `<svg class="sk-svg" viewBox="0 0 380 260" role="img" aria-label="Corte bidimensional">${ciz(SEKIL.yardim(true),oku(el))}</svg>`;
    }
    el.addEventListener('input',guncelle);
    el.addEventListener('click',guncelle);
    guncelle();
  }
  VIZ.fk06a_manometre3b = el => SEKIL.uc(el, {
    baslik:'Columna de agua en un tubo en U de vidrio', hareket:false, param:[suBasinc], metin:suOkuma,
    gorus:{target:[0,.60,0],dist:2.55,theta:.22,phi:1.43,fitAspect:1},
    yedek: kutu => yedekCiz(kutu,manometre,host=>({p:+host.querySelector('input').value})),
    kur(K,G,A) {
      const {THREE:T,MAT,put,std,cylG,glass,rbox} = K;
      const radius=.24, z=.07, bottom=.32, top=1.04;
      const water=std(0x2586a3,.23), wall=glass(0xb9e4ed,.25);
      put(G,rbox(.82,.07,.42,.018,MAT.dark),0,.045,0);
      put(G,rbox(.67,1.01,.055,.02,MAT.shell),0,.56,-.08);
      const cylinder=(x,y,r,h,mat,open=false)=>put(G,new T.Mesh(cylG(r,r,h,40,open),mat),x,y,z);
      function bend(r,mat) {
        const geo=new T.TorusGeometry(radius,r,20,64,Math.PI);
        put(G,new T.Mesh(geo,mat),0,bottom,z,0,0,Math.PI);
      }
      bend(.046,wall); bend(.036,water);
      const columns = [-radius,radius].map(x=>{
        cylinder(x,(top+bottom)/2,.046,top-bottom,wall,true);
        put(G,new T.Mesh(new T.TorusGeometry(.043,.004,10,32),MAT.metal),x,top,z,Math.PI/2);
        return cylinder(x,bottom,.036,1,water);
      });
      // Örnek kolunda dirsek, atmosfer kolunda açık ağız.
      const entree=new T.CatmullRomCurve3([ [-.24,1.04,z],[-.24,1.09,z],[-.27,1.115,z],[-.39,1.115,z] ].map(v=>new T.Vector3(...v)));
      put(G,new T.Mesh(new T.TubeGeometry(entree,24,.04,24,false),MAT.dark));
      for (let i=-10;i<=10;i++) {
        const w=i%5===0?.12:.063;
        put(G,rbox(w,.005,.003,.001,MAT.dark),0,.66+i*.031,-.045);
      }
      const bars=columns.map((_,i)=>put(G,rbox(.20,.008,.008,.002,MAT.orange),i? .122:-.122,.66,.10));
      A.etiket('Gas de muestra',[-.32,1.21,z]); A.etiket('Atmósfera',[.28,1.16,z]);
      const etiket=A.etiket('',[.02,.47,.11]);
      function ayarla(p) {
        const delta=p.p*10.2*.0775;
        columns.forEach((mesh,i)=>{
          const level=.66+(i?1:-1)*delta/2;
          mesh.scale.y=level-bottom; mesh.position.y=(level+bottom)/2;
          bars[i].position.y=level;
        });
        etiket.el.textContent='h = '+sayi(p.p*10.2,2)+' cm';
      }
      ayarla(A.p);
      return {degis:ayarla};
    }
  });

  const bourdonDurum = secim('Presión dentro del tubo',[ ['az','Baja'],['cok','Alta'] ]);
  function bourdonYedek(S,p) {
    const yuksek=p.durum==='cok', x=yuksek?265:253, y=yuksek?86:111;
    return S.daire(182,129,103,{dolgu:'chip',renk:'muted',w:4})
      + tup('M163 244 V209','clin-soft',15)
      + tup(`M163 213 C61 199 77 58 160 51 C204 44 244 52 ${x} ${y}`,'warn',13)
      + yol(`M${x} ${y} L229 ${y+27} L196 150`,'none','muted',6)
      + S.daire(183,141,12,{dolgu:'muted'}) + S.ok([ [183,141],yuksek?[234,75]:[118,112] ],{renk:'clin',w:4});
  }
  VIZ.fk06a_bourdon3b = el => SEKIL.uc(el, {
    baslik:'Corte abierto del manómetro de Bourdon', hareket:false, secenek:bourdonDurum,
    gorus:{target:[0,.62,0],dist:2.7,theta:.13,phi:1.47,fitAspect:1},
    yedek:kutu=>yedekCiz(kutu,bourdonYedek,host=>({durum:host.querySelector('[data-s][aria-pressed="true"]').dataset.s})),
    metin:p=>p.durum==='az'?'A baja presión, el tubo en C está más curvado. Siga la luz desde la entrada fija hasta el extremo cerrado del tubo. [[K6 s. 101–102]]':'Al aumentar la presión, el extremo libre se desplaza hacia fuera. El brazo de enlace y los engranajes convierten este pequeño movimiento en la desviación de la aguja. [[K6 s. 101–102]]',
    kur(K,G,A) {
      const {THREE:T,put,std,MAT,cylG,rbox} = K;
      const brass=std(0xc99b45,.35,.64), copper=std(0xb87932,.34,.62), red=std(0xb92d35,.35);
      const cy=.66;
      function disk(x,y,z,r,h,mat) {
        return put(G,new T.Mesh(cylG(r,r,h,64),mat),x,y,z,Math.PI/2);
      }
      disk(0,cy,-.08,.535,.08,MAT.dark);
      disk(0,cy,-.031,.51,.02,MAT.shell);
      put(G,new T.Mesh(new T.TorusGeometry(.523,.015,12,96),MAT.metal),0,cy,-.009);
      for(let i=0;i<=40;i++) {
        const a=(220-260*i/40)*Math.PI/180, h=i%5===0?.047:.023;
        put(G,new T.Mesh(new T.BoxGeometry(.008,h,.005),MAT.dark),.48*Math.cos(a),cy+.48*Math.sin(a),-.01,0,0,a-Math.PI/2);
      }
      put(G,new T.Mesh(cylG(.049,.049,.195,32),brass),0,.146,.06);
      put(G,new T.Mesh(cylG(.071,.071,.056,6),MAT.metal),0,.128,.06);
      put(G,rbox(.11,.09,.11,.013,brass),0,.253,.06);
      // Açık ön pencere, tüpün oval kesitini ve iç cidarını görünür kılar.
      const tubeMat=std(0xc8973d,.32,.64,{side:T.DoubleSide}), innerMat=std(0x835522,.48,.35,{side:T.DoubleSide});
      const tube=new T.Mesh(undefined,tubeMat), inner=new T.Mesh(undefined,innerMat);
      G.add(tube,inner);
      function section(radius,angle,inside) {
        const pts=[],indices=[],rows=72, cols=20;
        for(let i=0;i<=rows;i++) {
          const a=-Math.PI/2-angle*i/rows;
          for(let j=0;j<=cols;j++) {
            const b=2.22+4.98*j/cols, radial=radius+(inside?.020:.028)*Math.cos(b);
            pts.push(radial*Math.cos(a),.266+radius+radial*Math.sin(a),.064+(inside?.042:.05)*Math.sin(b));
            if(i<rows&&j<cols) {
              const k=i*(cols+1)+j; indices.push(k,k+cols+1,k+1,k+1,k+cols+1,k+cols+2);
            }
          }
        }
        const geo=new T.BufferGeometry(); geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
        geo.setIndex(indices); geo.computeVertexNormals(); return geo;
      }
      function gear(r,teeth,sector) {
        const shape=new T.Shape(), start=sector?Math.PI*.62:0, n=sector?Math.round(teeth*.34):teeth;
        shape.moveTo(0,0);
        for(let i=0;i<n;i++) {
          for(const [f,tip] of [ [0,false],[.18,true],[.52,true],[.70,false],[1,false] ]) {
            const a=start+(i+f)*2*Math.PI/teeth, rr=r+(tip?.005:-.005);
            shape.lineTo(rr*Math.cos(a),rr*Math.sin(a));
          }
        }
        shape.closePath();
        return new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.018,bevelEnabled:false}),sector?brass:MAT.dark);
      }
      const sector=put(G,gear(.16,40,true),.20,cy,.125);
      const pinion=put(G,gear(.04,10,false),0,cy,.125);
      put(sector,rbox(.29,.028,.017,.004,copper),0,0,.022);
      const leverEnd=new T.Vector3(.145,0,.027);
      disk(.20,cy,.165,.018,.025,MAT.chrome);
      const cap=put(G,rbox(.041,.064,.093,.009,copper));
      const link=put(G,new T.Mesh(cylG(.012,.012,1,16),MAT.metal));
      const pointer=new T.Group(); put(G,pointer,0,cy,.216);
      const arrow=new T.Shape(); arrow.moveTo(-.015,-.058);arrow.lineTo(.015,-.058);arrow.lineTo(.009,.25);arrow.lineTo(0,.455);arrow.lineTo(-.009,.25);arrow.closePath();
      put(pointer,new T.Mesh(new T.ExtrudeGeometry(arrow,{depth:.008,bevelEnabled:false}),red));
      disk(0,cy,.234,.027,.027,MAT.chrome);
      const up=new T.Vector3(0,1,0);
      function bicim(u) {
        const angle=5.06-.30*u, r=.387*5.06/angle, a=-Math.PI/2-angle;
        for(const mesh of [tube,inner]) { mesh.geometry.dispose();mesh.geometry=section(r,angle,mesh===inner); }
        cap.position.set(r*Math.cos(a),.266+r+r*Math.sin(a),.064);
        cap.rotation.z=a+Math.PI/2;
        const dx=cap.position.x-.20, dy=cap.position.y-cy, distance=Math.hypot(dx,dy);
        // Sabit uzunluklu biyel ile sektör kolunun kesişimi.
        const arm=.145, rod=.12;
        sector.rotation.z=Math.atan2(dy,dx)+Math.acos((distance*distance+arm*arm-rod*rod)/(2*distance*arm));
        pinion.rotation.z=-sector.rotation.z*4;
        pointer.rotation.z=1.58+pinion.rotation.z;
        sector.updateWorldMatrix(true, false);
        const pin=sector.localToWorld(leverEnd.clone()), tip=cap.position.clone();tip.z=.112;
        const delta=pin.clone().sub(tip); link.position.copy(tip).lerp(pin,.5);
        link.scale.y=delta.length();link.quaternion.setFromUnitVectors(up,delta.normalize());
      }
      let konum=A.p.durum==='cok'?1:0, ilk=konum, hedef=konum, baslangic=0;
      bicim(konum);
      return {
        degis(p) { ilk=konum; hedef=p.durum==='cok'?1:0; baslangic=performance.now(); },
        upd() {
          if(konum===hedef) return;
          const oran=A.RM ? 1 : Math.min(1,(performance.now()-baslangic)/500);
          konum=oran===1 ? hedef : ilk+(hedef-ilk)*oran*oran*(3-2*oran);
          bicim(konum);
        }
      };
    }
  });
})();
