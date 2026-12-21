(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = { a: 'middle', c: 'b' };
  const size = h => ({ vb: [560, h], vbDar: [370, h] });
  const choice = (ad, names) => ({
    id: 'durum', ad, liste: names.map((name, i) => ({ ad: name, d: String(i) })),
  });
  const pin = (x, y, ad, metin) => ({ x, y, ad, metin });

  VIZ.rs01c_derinlik = el => SEKIL.cizim(el, {
    baslik: 'Profundidad del daño en un corte de piel',
    giris: 'Los puntos muestran la profundidad que puede alcanzar cada grado de quemadura en un corte de piel sana. [[K7 s. 1556]]',
    gorunumler: [{ ad: 'Corte de piel', resim: '../img/resus/01c-deri.webp', en: 1024, boy: 683,
      noktalar: [
        pin(200, 144, 'I · Epidermis', 'El daño de primer grado se limita a la epidermis. [[K7 s. 1556]]'),
        pin(505, 288, 'II · Parte de la dermis', 'El daño de segundo grado penetra en la dermis y afecta a una parte de ella. [[K7 s. 1556]]'),
        pin(815, 498, 'III · Borde inferior dérmico', 'En la quemadura de espesor total el daño alcanza toda la dermis y pueden destruirse los vasos profundos y los nervios. [[K7 s. 1556]]'),
      ] }],
  });

  VIZ.rs01c_sok = el => SEKIL.sahne(el, {
    ...size(203), hareket: true, baslik: 'Tono vascular y perfusión tras la quemadura',
    secenek: choice('Fase', RS01C_OKUMA.sok.map(row => row[0])),
    ciz(S, t, p) {
      const i = +p.durum, w = S.w, y = 100;
      const radius = [14, 30, 35][i];
      const wall = side => {
        const edge = y + side * 36, mid = y + side * radius;
        return `M18 ${edge} C${w*.23} ${edge} ${w*.29} ${mid} ${w*.48} ${mid} S${w*.77} ${edge} ${w-18} ${edge}`;
      };
      let svg = S.t(w/2, 27, ['Vasoconstricción', 'Recuperación con cristaloides', 'Circulación hiperdinámica'][i], middle);
      svg += `<path d="${wall(-1)} L${w-18} 136 C${w*.77} 136 ${w*.67} ${y+radius} ${w*.48} ${y+radius} S${w*.23} 136 18 136Z" fill="var(--crit-soft)"/>`;
      for (const side of [-1, 1]) {
        svg += `<path d="${wall(side)}" fill="none" stroke="var(--crit)" stroke-width="9"/><path d="${wall(side)}" fill="none" stroke="var(--paper)" stroke-width="2"/>`;
      }
      const count = [5, 9, 13][i];
      for (let k = 0; k < count; k++) {
        const u = (k/count + t*[.09,.16,.23][i]) % 1;
        const x = 25 + u*(w-50), cy = y + Math.sin(k*2.7) * (radius-8);
        svg += `<g transform="translate(${x} ${cy}) rotate(-13)"><ellipse rx="8" ry="4" fill="var(--crit)"/><ellipse rx="4" ry="1.5" fill="var(--crit-soft)"/></g>`;
      }
      return svg + S.t(w/2, 181, ['Descenso del GC de hasta 50%', 'La función cardiaca se normaliza', 'Aumenta la demanda metabólica'][i], middle);
    },
    metin: p => RS01C_OKUMA.sok[+p.durum][1],
  });

  VIZ.rs01c_alan = el => {
    const sites = [
      [266,61,'Cabeza · ant.','4,5%'], [755,61,'Cabeza · post.','4,5%'],
      [183,192,'Brazo · ant.','4,5%'], [836,192,'Brazo · post.','4,5%'],
      [266,202,'Tronco · ant.','18%'], [754,202,'Tronco · post.','18%'],
      [229,391,'Pierna · ant.','9%'], [791,393,'Pierna · post.','9%'],
      [266,330,'Periné','1%'],
    ];
    return SEKIL.cizim(el, { baslik: 'Regla de los nueves · adulto',
      giris: 'Seleccione una región en las caras anterior y posterior del adulto. Las proporciones del brazo y de la pierna corresponden a la cara elegida de una sola extremidad. [[K7 s. 1558]]',
      gorunumler: [{ ad: 'Ant. y post.', resim: '../img/resus/01c-alan.webp', en: 1024, boy: 683,
        noktalar: sites.map(([x,y,ad,pay]) => pin(x,y,ad+' '+pay, ad+' representa el '+pay+' de la superficie corporal total. [[K7 s. 1558]]')) }],
    });
  };

  const total = p => (p.durum === '0' ? 4 : 2) * p.alan;
  VIZ.rs01c_hacim = el => SEKIL.grafik(el, {
    ...size(310), baslik: 'Volumen acumulado planificado tras la quemadura',
    secenek: choice('Protocolo', ['Parkland','Brooke modificada']),
    param: [{ id:'alan', ad:'Área de grado II–III', min:20, max:100, adim:1, deger:40, birim:'%' }],
    x:{ min:0, max:24, ad:'Tras la quemadura (h)', adimlar:[0,8,16,24] },
    y:{ min:0, max:400, ad:'Volumen (mL/kg)', adimlar:[0,100,200,300,400] },
    egriler:[{ f:(h,p) => total(p)*(h <= 8 ? h/16 : .5+(h-8)/32), renk:'clin' }],
    noktalar:p => [{ x:8,y:total(p)/2 }, { x:24,y:total(p) }],
    dikey:() => [{x:8}],
    okuma:p => `Si se supone una velocidad constante en cada periodo, a las 8 horas se acumulan ${total(p)/2} mL/kg y a las 24 horas ${total(p)} mL/kg. En la práctica, la velocidad de infusión se ajusta según la diuresis. [[K7 s. 1557]]`,
  });

  VIZ.rs01c_mesane = el => SEKIL.cizim(el, {
    baslik: 'De la sonda de Foley al transductor', giris: 'La conexión lateral de la línea de drenaje de la sonda permite medir la presión. [[K7 s. 1559]]',
    gorunumler: [{ ad: 'Conexiones externas', resim: '../img/resus/01c-mesane.webp', en: 1024, boy: 683,
      noktalar: [ [275, 247], [511, 195], [835, 245], [790, 555] ].map(([x, y], i) => {
        const [ad, metin] = RS01C_OKUMA.mesane[i];
        return { x, y, ad, metin };
      }),
    }],
  });

  function decision(el, question, outcomes, readings) {
    return SEKIL.adim(el, {
      ...size(208), baslik: question.join(' '), oto: false,
      adimlar: readings.map(([ad, metin, yes]) => ({ ad, metin, ciz(S) {
        const w = S.w, x = w/2;
        let svg = S.cizgi([ [x,5], [x+121,56], [x,107], [x-121,56], [x,5] ],
          { renk:'basic', dolgu:'basic-soft' }) + S.t(x,53,question,middle);
        outcomes.forEach((lines,j) => {
          const active = Number(yes) === j;
          const c = active ? 'clin' : 'muted', end = w*(j ? .75 : .25);
          const via = j ? w-22 : 22;
          svg += S.ok([ [x+(j ? 121 : -121),56], [via,56], [via,122], [end,122], [end,145] ], {renk:c,w:active ? 3 : 1.5});
          svg += S.t(via+(j ? -8 : 8),101,j ? 'Sí' : 'No',{a:j ? 'end' : 'start',renk:c});
          svg += S.kutu(end-w*.235,148,w*.47,53,{yazi:lines,renk:c,dolgu:active ? 'clin-soft' : 'paper'});
        });
        return svg;
      } })),
    });
  }

  VIZ.rs01c_hava = el => decision(el, ['¿Signos de urgencia','en la vía aérea?'],
    [ ['Proseguir','el examen'], ['Asegurar la vía aérea','O₂ y ventilación'] ],
    RS01C_OKUMA.hava.map(([ad,metin],i) => [ad,metin,i>0]));

  // Yerel başlangıç noktası topuk. Diz ve kalça açıları birbirini dengeler.
  function fallPose(S, u) {
    const bend = 25*Math.sin(Math.PI*u) + 7*u;
    const reach = -85*Math.sin(Math.PI*u) - 9*u;
    const limb = (d,c) => `<path d="${d}" fill="${S.renk(c)}"/>`;
    const arm = (far) => `<g transform="translate(0 -65) rotate(${reach*(far ? .65 : 1)})">
      ${limb('M-8 1 Q-7 -11 3 -8 Q10 -6 8 9 L6 32 Q0 37 -5 32 Z',far?'muted':'clin')}
      <g transform="translate(0 31) rotate(${-12-17*u})">
        ${limb('M-5 0 Q0 -6 6 0 Q7 8 3 26 L6 32 Q5 35 3 32 L2 30 L1 39 Q-3 41 -4 33 L-3 26 Q-7 10 -5 0','muted')}
      </g></g>`;
    const leg = far => `<g transform="translate(${far ? 9 : 0} 0)">
      ${limb('M-6 -10 H5 Q9 -5 20 -4 Q25 -3 24 0 H-7Z','ink')}
      <g transform="translate(0 -9) rotate(${bend})">
        ${limb('M-5 1 Q-5 -12 -9 -25 Q-11 -34 -6 -46 Q2 -52 7 -45 L5 1Z',far?'muted':'basic')}
        <g transform="translate(0 -44) rotate(${-2*bend})">
          ${limb('M-7 3 Q-11 -16 -13 -41 C-18 -63 14 -64 13 -43 Q12 -22 8 0 Q5 8 -7 3',far?'muted':'basic')}
        </g>
      </g></g>`;
    const hip = -9 - 88*Math.cos(bend*Math.PI/180);
    return `<g transform="translate(0 ${-7*Math.sin(u*Math.PI/2)-9*u**14}) rotate(${-90*u})" stroke="var(--paper)" stroke-width=".9" stroke-linejoin="round">
      ${leg(true)}${leg(false)}
      <g transform="translate(0 ${hip}) rotate(${5*(1-u)})">
        ${arm(true)}
        ${limb('M-6 -69 L-5 -80 Q-12 -88 -6 -98 C1 -108 20 -102 19 -91 L23 -85 L19 -84 Q20 -75 11 -77 L9 -68Z','muted')}
        ${limb('M-7 -84 Q-15 -100 1 -104 Q15 -107 19 -95 Q10 -99 6 -90 Q0 -94 1 -85Z','line')}
        ${limb('M-14 0 Q-16 -8 -13 -23 C-15 -45 -21 -66 -6 -74 L9 -70 Q20 -62 15 -44 Q20 -29 14 -19 L14 -2Z','clin')}
        ${arm(false)}
      </g></g>`;
  }

  VIZ.rs01c_dusme = el => SEKIL.sahne(el, {
    vb:[560,250], vbDar:[410,250], hareket:true, sure:5,
    baslik:'Caída desde la propia altura y evolución del traumatismo según la edad',
    secenek:choice('Indicador',['% por caídas','Riesgo relativo de morir']),
    ciz(S,t,p) {
      const x = S.dar ? 215 : 256, y = 224, cx = S.dar ? 327 : 425;
      const u = Math.pow(S.clamp((t-.55)/2.2,0,1),2);
      let svg = S.cizgi([ [8,y],[x+43,y] ],{renk:'muted'}) +
        `<g transform="translate(${x} ${y})">
          <path d="M-194 -44 A187 187 0 0 1 -24 -198" fill="none" stroke="var(--muted)" stroke-dasharray="4 6"/>
          <g opacity=".24">${fallPose(S,0)}${fallPose(S,1)}</g>
          ${fallPose(S,u)}
        </g>`;
      if (p.durum === '0') {
        return svg + S.t(cx,29,'Más de 65 años',middle) +
          `<g transform="translate(${cx} 100) rotate(-90)" fill="none" stroke-width="14">
            <circle r="46" stroke="var(--line)"/>
            <circle r="46" stroke-dasharray="${92*Math.PI*.9} ${92*Math.PI*.1}" stroke="${S.renk('basic')}"/>
          </g>` + S.t(cx,107,'90%',middle) + S.t(cx,181,['Caída desde la','propia altura'],middle);
      }
      const left = cx-35, right = cx+35;
      svg += S.t(cx,23,['Riesgo de muerte','con lesiones','igual de graves'],middle) +
        S.cizgi([ [left-25,178],[right+25,178] ],{renk:'line'});
      [left,right].forEach((a,i) => {
        const b = 139-39*i, renk = i ? 'clin' : 'basic';
        svg += S.cizgi([ [a,176],[a,b] ],{renk,w:5}) +
          S.daire(a,b,8,{dolgu:renk,renk:'paper'}) +
          S.t(a,b-14,i?'2×':'1×',middle) +
          S.t(a,200,i?'&gt;65':'&lt;65',middle);
      });
      return svg + S.t(cx,222,'Edad (años)',{a:'middle'});
    },
    metin:p => p.durum === '0' ? 'La caída esquemática muestra el mecanismo responsable del 90% de las lesiones en mayores de 65 años. [[K7 s. 1562]]' :
      'En algunos estudios, al comparar lesiones de igual gravedad, el riesgo de muerte tras un traumatismo en los mayores de 65 años fue el doble que en los menores de 65 años. [[K7 s. 1562]]',
  });

  VIZ.rs01c_triyaj = el => decision(el, ['¿La afluencia','supera la capacidad?'],
    [ ['Reasignar','recursos'], ['Hacer triaje','Organizar traslado'] ],
    RS01C_OKUMA.triyaj.map(([ad,metin],i) => [ad,metin,i===1]));

  function bag(x,y,colour) {
    return `<g transform="translate(${x} ${y})"><path d="M-9 4 Q0 -4 9 4 L17 10 Q20 13 19 22 L17 58 Q16 65 7 67 L5 75 H0 V68 H-5 V73 H-10 V66 Q-17 65 -18 58 L-20 18 Q-20 9 -9 4Z" fill="var(--paper)" stroke="var(--muted)" stroke-width="1.8"/><path d="M-16 24 Q-7 20 0 23 T16 23 L14 57 Q13 63 4 63 H-6 Q-14 62 -14 56Z" fill="${colour}"/><circle cy="7" r="2.5" fill="var(--muted)"/></g>`;
  }

  VIZ.rs01c_vaka = el => SEKIL.sahne(el, {
    ...size(190), baslik:'Proporción de unidades por componente en el caso',
    secenek:choice('Fase del caso',['Primer lote','Tras TEG/ROTEM']),
    ciz(S,t,p) {
      const n = p.durum === '0' ? 1 : 3;
      const centres = [S.w*.24, S.w*.59, S.w*.85];
      let svg = S.t(S.w/2,28,'Hematíes / plasma / plaquetas',middle);
      ['crit','warn','basic'].forEach((colour,i) => {
        const units = i === 0 ? n : 1;
        for (let k=0; k<units; k++) svg += bag(centres[i]+(k-(units-1)/2)*42,51,S.renk(colour));
        svg += S.t(centres[i],153,['Hematíes','Plasma','Plaquetas'][i],middle) +
          S.t(centres[i],176,units+' unidades',{a:'middle'});
      });
      return svg;
    },
    metin:p => p.durum === '0' ? 'En este caso se administra inicialmente el mismo número de unidades de concentrado de hematíes, plasma fresco congelado y plaquetas. [[K7 s. 1565–1566]]' :
      'Al detectarse una Hb de 7,0 g/dL y un patrón de hipercoagulabilidad, la proporción de unidades en el caso se modifica a 3:1:1. [[K7 s. 1566]]',
  });
})();
